<?php

namespace App\Http\Controllers\Api;

use App\Http\Requests\StoreCategoryRequest;
use App\Http\Requests\UpdateCategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Models\Category;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class CategoryController extends ApiController
{
    public function index(Request $request): JsonResponse
    {
        $categories = Category::withCount('products')->latest()->get();
        return $this->success(CategoryResource::collection($categories));
    }

    public function store(StoreCategoryRequest $request): JsonResponse
    {
        $category = Category::create($request->validated());
        return $this->success(
            new CategoryResource($category),
            'Kategori berhasil ditambahkan',
            201
        );
    }

    public function show(Category $category): JsonResponse
    {
        $category->loadCount('products');
        return $this->success(new CategoryResource($category));
    }

    public function update(UpdateCategoryRequest $request, Category $category): JsonResponse
    {
        $category->update($request->validated());
        return $this->success(
            new CategoryResource($category),
            'Kategori berhasil diupdate'
        );
    }

    public function destroy(Category $category): JsonResponse
    {
        $category->delete();
        return $this->success(null, 'Kategori berhasil dihapus');
    }
}
