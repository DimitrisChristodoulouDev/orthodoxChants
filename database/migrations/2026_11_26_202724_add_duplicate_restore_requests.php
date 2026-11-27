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
            $table->boolean('restored_public')->default(false);
        });
        Schema::create('duplicate_restore_requests', function (Blueprint $table) {
            $table->string('kind', 10);
            $table->unsignedBigInteger('item_id');
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->primary(['kind', 'item_id', 'user_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('duplicate_restore_requests');
        Schema::table('chant_documents', function (Blueprint $table) {
            $table->dropColumn('restored_public');
        });
    }
};
