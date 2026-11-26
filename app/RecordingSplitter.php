<?php

namespace App;

use Illuminate\Support\Facades\Log;
use Symfony\Component\Process\Exception\ProcessTimedOutException;
use Symfony\Component\Process\ExecutableFinder;
use Symfony\Component\Process\Process;

class RecordingSplitter
{
    public function duration(string $source): float
    {
        $output = $this->run('ffprobe', [
            '-v', 'error', '-protocol_whitelist', 'file', '-select_streams', 'a:0',
            '-show_entries', 'stream=index,duration:format=duration', '-of', 'json', $source,
        ], 20);
        $data = json_decode($output, true);
        $audio = $data['streams'][0] ?? null;
        $duration = $audio['duration'] ?? null;
        if (! is_numeric($duration)) {
            $duration = $data['format']['duration'] ?? null;
        }
        abort_unless($audio !== null && is_numeric($duration) && (float) $duration > 0, 422, 'Could not read the recording duration.');

        return (float) $duration;
    }

    public function split(string $source, array $cuts, array $targets): void
    {
        $starts = [0.0, ...$cuts];
        $filters = ['[0:a:0]asetpts=PTS-STARTPTS,asplit='.count($targets)];
        foreach ($targets as $index => $path) {
            $filters[0] .= '[s'.$index.']';
            $trim = 'atrim=start='.sprintf('%.3F', $starts[$index]);
            if (isset($cuts[$index])) {
                $trim .= ':end='.sprintf('%.3F', $cuts[$index]);
            }
            $filters[] = '[s'.$index.']'.$trim.',asetpts=PTS-STARTPTS[p'.$index.']';
        }

        $arguments = [
            '-nostdin', '-v', 'error', '-n', '-protocol_whitelist', 'file', '-i', $source,
            '-abort_on', 'empty_output_stream', '-filter_complex', implode(';', $filters),
        ];
        foreach ($targets as $index => $target) {
            array_push($arguments, '-map', '[p'.$index.']', '-map_metadata', '-1', '-c:a', 'flac', '-compression_level', '3', $target);
        }

        $this->run('ffmpeg', $arguments, 120);
    }

    private function run(string $tool, array $arguments, int $timeout): string
    {
        $configured = config('chants.audio_splitter.'.$tool);
        $local = storage_path('app/private/tools/ffmpeg/'.$tool.(PHP_OS_FAMILY === 'Windows' ? '.exe' : ''));
        $binary = $configured ? (is_file($configured) ? $configured : (new ExecutableFinder)->find($configured))
            : (is_file($local) ? $local : (new ExecutableFinder)->find($tool));
        abort_unless($binary, 503, 'The audio splitter requires FFmpeg and ffprobe.');

        $process = new Process([$binary, ...$arguments], timeout: $timeout);
        try {
            $process->run();
        } catch (ProcessTimedOutException) {
            abort(503, 'Audio processing timed out.');
        }
        if (! $process->isSuccessful()) {
            Log::warning('Local recording split command failed.', ['tool' => $tool, 'exit_code' => $process->getExitCode()]);
            abort(422, 'Could not process this recording.');
        }

        return $process->getOutput();
    }
}
