<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Note;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // Create test user
        $user = User::create([
            'name' => 'Test User',
            'email' => 'test@example.com',
            'password' => bcrypt('password'),
        ]);

        // Create test notes
        Note::create([
            'title' => 'Welcome to Notes App',
            'content' => 'This is your first note. You can edit or delete it.',
            'priority' => 'high',
            'user_id' => $user->id,
        ]);

        Note::create([
            'title' => 'Shopping List',
            'content' => 'Milk, Eggs, Bread, Cheese',
            'priority' => 'medium',
            'user_id' => $user->id,
        ]);

        Note::create([
            'title' => 'Project Ideas',
            'content' => 'Build a notes app with Laravel and React',
            'priority' => 'high',
            'user_id' => $user->id,
        ]);
    }
}
