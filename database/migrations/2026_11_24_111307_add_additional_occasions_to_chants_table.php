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
        Schema::table('chants', function (Blueprint $table) {
            $table->json('additional_occasions')->nullable();
            $table->json('additional_modes')->nullable();
            $table->string('album_upload_batch', 32)->nullable()->index();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('chants', function (Blueprint $table) {
            $table->dropColumn(['additional_occasions', 'additional_modes', 'album_upload_batch']);
        });
    }
};
