<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('recording_name_links', function (Blueprint $table) {
            $table->text('bio_en')->nullable();
            $table->text('bio_el')->nullable();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('recording_name_links', function (Blueprint $table) {
            $table->dropColumn(['bio_en', 'bio_el']);
        });
    }
};
