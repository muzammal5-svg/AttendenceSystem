<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserAuthController extends Controller
{
    public function signup(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:users,email',
                'password' => 'required|string|min:6',
            ]);

            $input = $request->all();

            // Password ko hash karna zaroori hai
            $input["password"] = bcrypt($input["password"]);

            // User create karna
            $user = User::create($input);

            // Token generate karna (Sanctum)
            $success['token'] = $user->createToken('MZWebSolutions')->plainTextToken;
            $success['name'] = $user->name;
            $success['email'] = $user->email;
            $success['user'] = $user;

            // Response return karna
            return response()->json([
                "success" => true, 
                "result" => $success, 
                "message" => "User registered successfully"
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $e->errors()
            ], 422);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Registration failed: ' . $e->getMessage()
            ], 500);
        }
    }

    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:6',
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid login credentials'
            ], 401);
        }

        // Delete old tokens
        $user->tokens()->delete();

        // Create new token
        $token = $user->createToken('MZWebSolutions')->plainTextToken;

        return response()->json([
            'success' => true,
            'result' => [
                'token' => $token,
                'name' => $user->name,
                'email' => $user->email,
                'user' => $user
            ],
            'message' => 'Login successful'
        ]);
    }

    public function user(Request $request)
    {
        return response()->json([
            'success' => true,
            'result' => $request->user(),
            'message' => 'User data retrieved successfully'
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'success' => true,
            'message' => 'Logged out successfully'
        ]);
    }
}
