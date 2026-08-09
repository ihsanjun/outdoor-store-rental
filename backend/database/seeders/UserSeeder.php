<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Admin',
            'email' => 'admin@outdoorstore.com',
            'password' => bcrypt('Admin123!'),
            'role' => 'admin',
        ]);

        User::create([
            'name' => 'User',
            'email' => 'user@outdoorstore.com',
            'password' => bcrypt('User123!'),
            'role' => 'user',
        ]);
    }
}
