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
        Schema::create('chant_albums', function (Blueprint $table): void {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->string('occasion');
            $table->string('recorded', 10);
            $table->timestamps();
        });

        Schema::table('chants', function (Blueprint $table): void {
            $table->foreignId('album_id')->nullable()->constrained('chant_albums')->nullOnDelete();
            $table->string('upload_token', 32)->nullable();
            $table->unique(['user_id', 'upload_token']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('chants', function (Blueprint $table): void {
            $table->dropUnique(['user_id', 'upload_token']);
            $table->dropConstrainedForeignId('album_id');
            $table->dropColumn('upload_token');
        });
        Schema::dropIfExists('chant_albums');
    }
};
