<?php

namespace App\Http\Controllers;

use App\Models\FoodCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

use function Symfony\Component\Clock\now;

class FoodCategoryController extends Controller
{
    public function index()
    {
        // $res = FoodCategory::get();

        $res = DB::table('food_categories')->get();

        return response()->json($res);
    }

    public function Create(Request $request)
    {
        $requests = $request->all();

        FoodCategory::insert([
            'category_name' => $requests['categoryName'],
            'created_at' => now()
        ]);

        return response()->json('category created successfully',  201);
    }
}
