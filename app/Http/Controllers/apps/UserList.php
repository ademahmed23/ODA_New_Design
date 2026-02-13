<?php

namespace App\Http\Controllers\apps;

use App\Http\Controllers\Controller;
use App\Models\Zone17;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class UserList extends Controller
{
    public function management(Request $request)
    {
        $zone = 'zone17s';
        $name = 'Shawaa Kaabaa';

        $count = Zone17::count();
        $woredacount = Zone17::distinct('woreda')->count('woreda');

        $woredas = DB::table($zone)
            ->select('woreda')
            ->distinct()
            ->orderBy('woreda', 'ASC')
            ->pluck('woreda');

        $userDuplicates = Zone17::select('member_id')
            ->groupBy('member_id')
            ->havingRaw('COUNT(*) > 1')
            ->count();

        $woredaCounts = Zone17::select('woreda', DB::raw('count(*) as total'))
            ->groupBy('woreda')
            ->pluck('total', 'woreda')
            ->toArray();

        return view('content.apps.app-user-list', compact(
            'zone',
            'name',
            'count',
            'woredacount',
            'woredas',
            'userDuplicates',
            'woredaCounts'
        ));
    }

    public function index(Request $request)
    {
        $columns = [
            0 => 'id',
            1 => 'member_id',
            2 => 'first_name',
            3 => 'middle_name',
            4 => 'last_name',
            5 => 'woreda',
            6 => 'gender',
            7 => 'age',
            8 => 'education_level',
            9 => 'address',
            10 => 'contact_number',
            11 => 'email',
            12 => 'position',
            13 => 'joined_date',
            14 => 'membership_type',
            15 => 'membership_fee',
        ];

        $query = Zone17::query();

        // Woreda filter
        if ($request->filled('woreda')) {
            $query->where('woreda', $request->woreda);
        }

        // Search filter
        if (! empty($request->input('search.value'))) {
            $search = $request->input('search.value');
            $query->where(function ($q) use ($search) {
                $q->where('member_id', 'LIKE', "%{$search}%")
                    ->orWhere('first_name', 'LIKE', "%{$search}%")
                    ->orWhere('last_name', 'LIKE', "%{$search}%");
            });
        }

        $totalFiltered = $query->count();
        $totalRecords = Zone17::count();

        // Ordering
        $orderColumnIndex = $request->input('order.0.column', 0);
        $orderDir = $request->input('order.0.dir', 'desc');

        $orderColumn = $columns[$orderColumnIndex] ?? 'id';
        $orderDir = in_array($orderDir, ['asc', 'desc']) ? $orderDir : 'desc';

        // Pagination
        $start = $request->input('start', 0);
        $length = $request->input('length', 10);

        $data = $query
            ->offset($start)
            ->limit($length)
            ->orderBy($orderColumn, $orderDir)
            ->get(); // ✅ Use get(), not all()

        $result = [];
        $no = $start;

        foreach ($data as $row) {
            $result[] = [
                'id' => ++$no,
                'member_id' => $row->member_id,
                'first_name' => $row->first_name,
                'middle_name' => $row->middle_name,
                'last_name' => $row->last_name,
                'woreda' => $row->woreda,
                'gender' => $row->gender,
                'age' => $row->age,
                'education_level' => $row->education_level,
                'address' => $row->address,
                'contact_number' => $row->contact_number,
                'email' => $row->email,
                'position' => $row->position,
                'joined_date' => $row->joined_date,
                'membership_type' => $row->membership_type,
                'membership_fee' => $row->membership_fee,
            ];
        }

        return response()->json([
            'draw' => intval($request->input('draw', 1)),
            'recordsTotal' => $totalRecords,
            'recordsFiltered' => $totalFiltered,
            'data' => $result,
        ]);
    }
}
