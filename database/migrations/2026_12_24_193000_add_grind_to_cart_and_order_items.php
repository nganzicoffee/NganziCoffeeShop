<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('cart_items', function (Blueprint $table) {
            $table->string('grind', 32)->default('whole-bean')->after('variant_id');
            // Create standalone FK indexes before dropping the composite unique index (MySQL 8 requirement).
            $table->index('cart_id');
            $table->index('variant_id');
            $table->dropUnique(['cart_id', 'variant_id']);
            $table->unique(['cart_id', 'variant_id', 'grind']);
        });

        Schema::table('order_items', function (Blueprint $table) {
            $table->string('grind', 32)->nullable()->after('variant_label');
        });
    }

    public function down(): void
    {
        Schema::table('order_items', function (Blueprint $table) {
            $table->dropColumn('grind');
        });

        Schema::table('cart_items', function (Blueprint $table) {
            $table->dropUnique(['cart_id', 'variant_id', 'grind']);
            $table->unique(['cart_id', 'variant_id']);
            $table->dropIndex(['cart_id']);
            $table->dropIndex(['variant_id']);
            $table->dropColumn('grind');
        });
    }
};
