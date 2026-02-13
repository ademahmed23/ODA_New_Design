<?php

namespace App\Http\Controllers\tables;

use App\Http\Controllers\Controller;
use App\Models\Weekly;

class DatatableAdvanced extends Controller
{
    public function index()
    {
        $data = Weekly::orderBy('id', 'DESC')->get();

        return view('content.tables.tables-datatables-advanced', compact('data'));
    }
}
