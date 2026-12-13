<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head>
<body style="margin:0;background:#f8f5ee;color:#292621;font-family:'Segoe UI',Arial,sans-serif">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8f5ee">
<tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:580px;background:#fffdf8;border:1px solid #e7dece;border-radius:14px;overflow:hidden">
<tr><td style="padding:24px 28px;background:#742d36;color:#fff4e2;border-bottom:3px solid #d2a960">
    <p style="margin:0;font:700 27px Georgia,serif"><span aria-hidden="true" style="color:#e4bd77">✚</span> Orthodox Chants</p>
    <p lang="el" style="margin:5px 0 0;color:#f0dfce;font-size:13px">Ορθόδοξοι Ύμνοι</p>
</td></tr>
<tr><td style="padding:30px 28px">
    <h1 style="margin:0 0 14px;font:700 25px Georgia,serif;color:#672a33">{{ $subjectLine }}</h1>
    <p style="margin:0;color:#3e352d;font-size:15px;line-height:1.65;overflow-wrap:anywhere">{!! nl2br(e($copy)) !!}</p>
    @if ($verificationCode)
        <p style="margin:22px 0 0;padding:14px;background:#f8eee6;border:1px solid #e7dece;border-radius:8px;text-align:center;color:#742d36;font:700 30px 'Courier New',monospace;letter-spacing:0.14em">{{ $verificationCode }}</p>
    @endif
    @if ($actionUrl)
        <p style="margin:22px 0 0"><a href="{{ $actionUrl }}" style="display:inline-block;border-radius:7px;background:#742d36;color:#fff;padding:11px 16px;text-decoration:none;font-weight:700">Open Orthodox Chants / Άνοιγμα ιστοτόπου</a></p>
    @endif
</td></tr>
<tr><td style="padding:17px 28px;background:#f4ede1;border-top:1px solid #e7dece;color:#61554b;font-size:12px">Orthodox Chants · Greek Orthodox audio library</td></tr>
</table>
</td></tr>
</table>
</body>
</html>
