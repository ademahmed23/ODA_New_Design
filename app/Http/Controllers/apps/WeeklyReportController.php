<?php

namespace App\Http\Controllers\apps;

use App\Http\Controllers\Controller;
use App\Models\Weekly;
use Illuminate\Contracts\View\View;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class WeeklyReportController extends Controller
{
    /**
     * Dashboard view with summary stats
     */
    public function week(): View
    {
        // dd('week');
        $users = Weekly::all();
        $userCount = $users->count();
        $verified = Weekly::whereNotNull('zone')->get()->count();
        $notVerified = Weekly::whereNull('qonnaa_bulaa')->get()->count();
        $usersUnique = $users->unique(['percent']);
        $userDuplicates = $users->diff($usersUnique)->count();
        $data = Weekly::orderBy('id', 'DESC')->get();

        return view('content.laravel-example.index', compact('data'), [
            'totalUser' => $userCount,
            'verified' => $verified,
            'notVerified' => $notVerified,
            'userDuplicates' => $userDuplicates,
        ]);
    }

    /**
     * Display a listing of the resource.
     *
     * @return \Illuminate\Http\Response
     */

    /**
     * DataTable JSON for weekly
     */
    public function index(Request $request): JsonResponse
    {
        $columns = [
            1 => 'id',
            2 => 'zone',
            3 => 'qonnaa_bulaa',
            4 => 'H_Mootummaa',
            5 => 'J_magaalaa',
            6 => 'action',
        ];

        $totalData = Weekly::count();
        $totalFiltered = $totalData;

        $limit = $request->input('length') ?? 10;
        $start = $request->input('start') ?? 0;
        $order = $columns[$request->input('order.0.column')] ?? 'id';
        $dir = $request->input('order.0.dir') ?? 'desc';

        $query = Weekly::query();

        if (! empty($request->input('search.value'))) {
            $search = $request->input('search.value');
            $query->where(function ($q) use ($search) {
                $q->where('zone', 'LIKE', "%{$search}%")
                    ->orWhere('qonnaa_bulaa', 'LIKE', "%{$search}%")
                    ->orWhere('H_Mootummaa', 'LIKE', "%{$search}%")
                    ->orWhere('J_magaalaa', 'LIKE', "%{$search}%");
            });

            $totalFiltered = $query->count();
        }

        $users = $query->offset($start)
            ->limit($limit)
            ->orderBy($order, $dir)
            ->get();

        $data = [];
        $ids = $start;

        foreach ($users as $user) {
            $data[] = [
                'id' => $user->id,
                'fake_id' => ++$ids,
                'zone' => $user->zone,
                'qonnaa_bulaa' => $user->qonnaa_bulaa,
                'H_Mootummaa' => $user->H_Mootummaa,
                'J_magaalaa' => $user->J_magaalaa,
                'action' => '<button class="btn btn-sm btn-primary edit-record" data-id="'.$user->id.'">Edit</button>
                         <button class="btn btn-sm btn-danger delete-record" data-id="'.$user->id.'">Delete</button>',
            ];
            // dd($data[]);
        }

        return response()->json([
            'draw' => intval($request->input('draw')),
            'recordsTotal' => intval($totalData),
            'recordsFiltered' => intval($totalFiltered),
            'data' => $data,
        ]);
    }

    /**
     * Create or update weekly report
     */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'zone' => 'required|string|max:255',
            'week' => 'required|string|max:10',
            'woreda_or_city' => 'nullable|string|max:255',
            'qonnaa_bulaa' => 'nullable|integer',
            'H_Mootummaa' => 'nullable|integer',
            'J_magaalaa' => 'nullable|integer',
            'daldalaa_a_c' => 'nullable|integer',
            'sector' => 'nullable|integer',
            'geejjiba' => 'nullable|integer',
        ]);

        $report = Weekly::where('zone', $validated['zone'])
            ->where('week', $validated['week'])
            ->first();

        if ($report) {
            // Increment existing report
            foreach ($validated as $field => $value) {
                if (in_array($field, ['qonnaa_bulaa', 'H_Mootummaa', 'J_magaalaa', 'daldalaa_a_c', 'sector', 'geejjiba'])) {
                    $report->increment($field, $value ?? 0);
                }
            }

            return response()->json('Updated');
        } else {
            Weekly::create($validated);

            return response()->json('Created');
        }
    }

    /**
     * Get a weekly report by ID
     */
    public function edit($id): JsonResponse
    {
        $report = Weekly::findOrFail($id);

        return response()->json($report);
    }

    /**
     * Update a weekly report by ID
     */
    public function update(Request $request, $id): JsonResponse
    {
        $report = Weekly::findOrFail($id);
        $validated = $request->validate([
            'zone' => 'required|string|max:255',
            'week' => 'required|string|max:10',
            'woreda_or_city' => 'nullable|string|max:255',
            'qonnaa_bulaa' => 'nullable|integer',
            'H_Mootummaa' => 'nullable|integer',
            'J_magaalaa' => 'nullable|integer',
            'daldalaa_a_c' => 'nullable|integer',
            'sector' => 'nullable|integer',
            'geejjiba' => 'nullable|integer',
        ]);

        $report->update($validated);

        return response()->json('Updated');
    }

    /**
     * Delete a weekly report
     */
    public function destroy($id): JsonResponse
    {
        Weekly::where('id', $id)->delete();

        return response()->json('Deleted');
    }

    /**
     * Fetch weeks based on zone (AJAX)
     */
    public function fetchWeek($zone): JsonResponse
    {
        $weeks = Weekly::where('zone', $zone)
            ->select('week')
            ->distinct()
            ->pluck('week');

        return response()->json($weeks);
    }
}
