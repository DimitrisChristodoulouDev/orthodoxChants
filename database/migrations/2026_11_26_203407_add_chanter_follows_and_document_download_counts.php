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
        Schema::table('chant_documents', function (Blueprint $table) {
            $table->unsignedBigInteger('downloads')->default(0);
        });
        Schema::create('chanter_follows', function (Blueprint $table) {
            $table->char('chanter_key', 64);
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('name');
            $table->primary(['chanter_key', 'user_id']);
            $table->index('user_id');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('chanter_follows');
        Schema::table('chant_documents', function (Blueprint $table) {
            $table->dropColumn('downloads');
        });
    }
};
