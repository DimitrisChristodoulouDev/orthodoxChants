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
        Schema::create('chant_documents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('title');
            $table->json('modes');
            $table->longText('text')->nullable();
            $table->string('author')->nullable();
            $table->unsignedSmallInteger('writing_year')->nullable();
            $table->json('occasions');
            $table->string('chanted_by')->nullable();
            $table->string('file');
            $table->string('filename');
            $table->char('file_sha256', 64)->unique();
            $table->timestamp('published_at')->nullable()->index();
            $table->timestamps();
        });

        Schema::create('chant_document_track', function (Blueprint $table) {
            $table->foreignId('document_id')->constrained('chant_documents')->cascadeOnDelete();
            $table->foreignId('chant_id')->constrained('chants')->restrictOnDelete();
            $table->primary(['document_id', 'chant_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chant_document_track');
        Schema::dropIfExists('chant_documents');
    }
};
