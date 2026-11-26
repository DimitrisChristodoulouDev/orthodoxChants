<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $demoProfiles = [
            ['chant-archive@example.invalid', 'Chant Archive'],
            ['demo-chanter@example.invalid', 'Demo Chanter'],
            ['demo-listener@example.invalid', 'Demo Listener'],
        ];

        foreach ($demoProfiles as [$email, $name]) {
            User::firstOrCreate(['email' => $email], [
                'name' => $name,
                'password' => Str::random(64),
            ]);
        }
    }
}
