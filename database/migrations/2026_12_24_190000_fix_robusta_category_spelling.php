<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        if (! Schema::hasTable('categories')) {
            return;
        }

        $matches = DB::table('categories')
            ->whereRaw('LOWER(slug) = ?', ['robasta'])
            ->orWhereRaw('LOWER(name) = ?', ['robasta'])
            ->get();

        foreach ($matches as $category) {
            $slugTaken = DB::table('categories')
                ->where('slug', 'robusta')
                ->where('id', '!=', $category->id)
                ->exists();

            $update = ['name' => 'Robusta'];
            if (! $slugTaken) {
                $update['slug'] = 'robusta';
            }

            DB::table('categories')
                ->where('id', $category->id)
                ->update($update);
        }
    }

    public function down(): void
    {
        // Intentional no-op: do not restore misspelled category names.
    }
};
