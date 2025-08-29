@extends('layouts.backend.app')

@section('title','Dashboard')

@push('css')
    <script src="https://cdnjs.cloudflare.com/ajax/libs/jquery/3.6.0/jquery.min.js" integrity="sha512-894YE6QWD5I59HgZOGReFYm4dnWc1Qt5NtvYSaNcOP+u1T9qYdvdihz0PPSiiqn/+/3e7Jo4EaG7TubfWGUrMQ==" crossorigin="anonymous" referrerpolicy="no-referrer"></script>
    <link rel="stylesheet" href="{{ asset('backend/date/bootstrap3-wysihtml5.min.css') }}">
    <link rel="stylesheet" href="{{ asset('backend/date/bootstrap-datepicker.min.css') }}">
    <link rel="stylesheet" href="{{ asset('backend/date/daterangepicker.css') }}">

    <!-- Soft UI look & feel (Design-only) -->
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap" rel="stylesheet">

    <style>
        :root{
            --soft-primary:#cb0c9f;   /* Soft UI magenta */
            --soft-info:#17c1e8;
            --soft-success:#82d616;
            --soft-dark:#344767;
            --soft-muted:#8392ab;
            --soft-bg:#f8f9fe;
            --soft-card:#ffffff;
        }
        body{
            font-family: 'Poppins', system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif;
            background: radial-gradient(1200px 600px at -10% -10%, #ffffff 0%, #f2f5ff 40%, #eef1ff 60%, var(--soft-bg) 100%);
            color: var(--soft-dark);
        }
        .page-header{
            background: linear-gradient(135deg, rgba(203,12,159,.08), rgba(23,193,232,.08));
            border: 1px solid rgba(131,146,171,.15);
            border-radius: 18px;
            padding: 18px 16px;
            box-shadow: 0 10px 30px rgba(52,71,103,.06);
        }
        .page-pretitle{
            color: var(--soft-muted);
            font-weight: 600;
            letter-spacing: .04em;
            text-transform: uppercase;
            font-size: 12px;
        }
        .page-title{
            font-weight: 700;
            color: var(--soft-dark);
        }

        /* Soft UI card */
        .soft-card{
            background: var(--soft-card);
            border-radius: 18px !important;
            border: 0 !important;
            box-shadow:
                10px 10px 30px rgba(52,71,103,.08),
                -6px -6px 18px rgba(255,255,255,.7);
        }
        .soft-card .card-body{
            padding: 16px 16px;
        }
        .subheader{
            color: var(--soft-muted);
            font-weight: 600;
            letter-spacing: .02em;
        }
        .h1{
            color:#111827;
        }

        /* Avatars / badges */
        .avatar{
            display:inline-grid;
            place-items:center;
            width:40px;height:40px;border-radius:12px;
            box-shadow: inset 0 0 0 1px rgba(131,146,171,.15);
        }
        .bg-blue{ background: linear-gradient(135deg,#2152ff,#21d4fd); }
        .bg-green{ background: linear-gradient(135deg,#82d616,#28c76f); }
        .bg-yellow{ background: linear-gradient(135deg,#f8b84e,#f39c12); }
        .text-white{ color:#fff; }

        /* Buttons */
        .btn.btn-primary{
            background: linear-gradient(135deg,var(--soft-primary),#7928ca) !important;
            border: 0 !important;
            color:#fff !important;
            font-weight:600;
            border-radius:12px;
            box-shadow: 0 6px 20px rgba(203,12,159,.25);
        }
        .btn.btn-default{
            background:#fff !important; border:1px solid rgba(131,146,171,.25) !important;
            color:var(--soft-dark) !important; border-radius:12px !important;
        }

        /* Inputs */
        #date_filter{
            border-radius:12px !important;
            box-shadow: inset 0 1px 2px rgba(52,71,103,.06);
        }

        /* Tables */
        .card-table thead th{
            color: var(--soft-muted);
            font-weight:600;
            text-transform: uppercase;
            font-size: 12px;
            border-bottom: 1px solid rgba(131,146,171,.2);
        }
        .card-table tbody td{
            border-top: 1px solid rgba(131,146,171,.15);
        }
        .card-title{
            font-weight:700;
            color: var(--soft-dark);
        }

        /* Charts sizing keeps original classes */
        .chart-sm{ height: 70px; }
        .chart-lg{ height: 280px; }

        /* Your grid helper kept as-is */
        .col-sm-3half {
            position: relative;
            min-height: 1px;
            padding-right: 13px;
            padding-left: 13px;
        }
        @media (min-width: 768px) {
            .col-sm-3half, .col-sm-8half { float: left; }
            .col-sm-3half { width: 20%; }
            .col-sm-8half { width: 70.83333333%; }
        }
    </style>
@endpush


@section('content')
    <div class="container-xl">
        <!-- Page title -->
        <div class="page-header d-print-none">
            <div class="row align-items-center">
                <div class="col d-none d-sm-inline-block">
                    <div class="page-pretitle">Overview</div>
                    <h2 class="page-title">Dashboard</h2>
                </div>
                <div class="col-auto ms-auto">
                    <div class="btn-list">
                        <form action="" method="get" class="flex gap-2">
                         <span>
                            <input type="text" class="btn btn-default" id="date_filter" name="date_filter" placeholder="YYYY-MM-DD - YYYY-MM-DD">
                          </span>
                            <button class="btn btn-primary">Filter</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <div class="page-body">
        <div class="container-xl">
            <div class="row row-deck row-cards">

                <!-- headline cards -->
                <div class="col-sm-6 col-sm-3half">
                    <div class="card soft-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center"><div class="subheader">Click</div></div>
                            <div class="d-flex align-items-baseline"><div class="h1 mb-0 me-2">{{ $totalClick }}</div></div>
                        </div>
                        <div id="click" class="chart-sm"></div>
                    </div>
                </div>
                <div class="col-sm-6 col-sm-3half">
                    <div class="card soft-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center"><div class="subheader">Unique</div></div>
                            <div class="d-flex align-items-baseline"><div class="h1 mb-0 me-2">{{ $totalUnique }}</div></div>
                        </div>
                        <div id="unique" class="chart-sm"></div>
                    </div>
                </div>
                <div class="col-sm-6 col-sm-3half">
                    <div class="card soft-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center"><div class="subheader">Conversion</div></div>
                            <div class="d-flex align-items-baseline"><div class="h1 mb-0 me-2">{{ $totalConversion }}</div></div>
                        </div>
                        <div id="conversion" class="chart-sm"></div>
                    </div>
                </div>
                <div class="col-sm-6 col-sm-3half">
                    <div class="card soft-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center"><div class="subheader">Payout</div></div>
                            <div class="d-flex align-items-baseline"><div class="h1 mb-0 me-2">{{ $totalPayout }}</div></div>
                        </div>
                        <div id="payout" class="chart-sm"></div>
                    </div>
                </div>
                <div class="col-sm-6 col-sm-3half">
                    <div class="card soft-card">
                        <div class="card-body">
                            <div class="d-flex align-items-center"><div class="subheader">Balance</div></div>
                            <div class="d-flex align-items-baseline"><div class="h1 mb-0 me-2">{{ Auth::user()->balance }}</div></div>
                        </div>
                        <div id="balance" class="chart-sm"></div>
                    </div>
                </div>

                <!-- traffic & last month -->
                <div class="col-lg-8">
                    <div class="row row-cards">
                        <div class="col-12">
                            <div class="card soft-card">
                                <div class="card-body">
                                    <h3 class="card-title">Traffic Stats</h3>
                                    <div id="traffic-static" class="chart-lg"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-md-4">
                    <div class="row row-cards">
                        <div class="col-12">
                            <div class="card card-sm soft-card">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-auto">
                                          <span class="bg-blue text-white avatar">
                                            <!-- sitemap icon -->
                                            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-sitemap" width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                               <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                               <rect x="3" y="15" width="6" height="6" rx="2"></rect>
                                               <rect x="15" y="15" width="6" height="6" rx="2"></rect>
                                               <rect x="9" y="3" width="6" height="6" rx="2"></rect>
                                               <path d="M6 15v-1a2 2 0 0 1 2 -2h8a2 2 0 0 1 2 2v1"></path>
                                               <line x1="12" y1="9" x2="12" y2="12"></line>
                                            </svg>
                                          </span>
                                        </div>
                                        <div class="col">
                                            <div class="font-weight-medium">{{ $last_month['last_month_click'] }} Clicks</div>
                                            <div class="text-muted">Last Month</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12">
                            <div class="card card-sm soft-card">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-auto">
                                          <span class="bg-green text-white avatar">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="icon" width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path><circle cx="6" cy="19" r="2"></circle><circle cx="17" cy="19" r="2"></circle><path d="M17 17h-11v-14h-2"></path><path d="M6 5l14 1l-1 7h-13"></path>
                                            </svg>
                                          </span>
                                        </div>
                                        <div class="col">
                                            <div class="font-weight-medium">{{ $last_month['last_month_unique'] }} Unique</div>
                                            <div class="text-muted">Last Month</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12">
                            <div class="card card-sm soft-card">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-auto">
                                          <span class="bg-yellow text-white avatar">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-filter" width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                              <path d="M5.5 5h13a1 1 0 0 1 .5 1.5l-5 5.5l0 7l-4 -3l0 -4l-5 -5.5a1 1 0 0 1 .5 -1.5"></path>
                                            </svg>
                                          </span>
                                        </div>
                                        <div class="col">
                                            <div class="font-weight-medium">{{ $last_month['last_month_conversion'] }} Conversion</div>
                                            <div class="text-muted">Last Month</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div class="col-12">
                            <div class="card card-sm soft-card">
                                <div class="card-body">
                                    <div class="row align-items-center">
                                        <div class="col-auto">
                                          <span class="bg-yellow text-white avatar">
                                            <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-currency-dollar" width="20" height="20" viewBox="0 0 24 24" stroke-width="2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round">
                                              <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                                              <path d="M16.7 8a3 3 0 0 0 -2.7 -2h-4a3 3 0 0 0 0 6h4a3 3 0 0 1 0 6h-4a3 3 0 0 1 -2.7 -2"></path>
                                              <path d="M12 3v3m0 12v3"></path>
                                            </svg>
                                          </span>
                                        </div>
                                        <div class="col">
                                            <div class="font-weight-medium">{{ $last_month['last_month_payout'] }} Payout</div>
                                            <div class="text-muted">Last Month</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div><!-- /row -->
                </div><!-- /col -->

                <!-- Top tables -->
                <div class="col-lg-6 col-xl-6">
                    <div class="card soft-card">
                        <div class="card-body" style="position: relative;">
                            <h3 class="card-title">Top Offer</h3>
                            <div class="table-responsive">
                                <table class="table table-vcenter card-table">
                                  <thead>
                                    <tr>
                                      <th>Name</th>
                                      <th>Click</th>
                                      <th>Conversion</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    @foreach ($top_offers as $offer)
                                      @if ($offer->reports_count > 0)
                                        <tr>
                                            <td><a href="{{ route('affiliate.offer.show',$offer->id) }}">({{ $offer->id }}) {{ $offer->name }}</a></td>
                                            <td>{{ $offer->reports_count }}</td>
                                            <td>{{ $offer->reports->count() }}</td>
                                        </tr>
                                      @endif
                                    @endforeach
                                  </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="col-lg-6 col-xl-6">
                    <div class="card soft-card">
                        <div class="card-body" style="position: relative;">
                            <h3 class="card-title">Top Country</h3>
                            <div class="table-responsive">
                                <table class="table table-vcenter card-table">
                                  <thead>
                                    <tr>
                                      <th>Country</th>
                                      <th>Click</th>
                                      <th>Conversion</th>
                                    </tr>
                                  </thead>
                                  <tbody>
                                    @foreach ($top_countries as $country)
                                      @if ($country->reports_count  > 0)
                                        <tr>
                                            <td>{{ $country->name }}</td>
                                            <td>{{ $country->reports_count }}</td>
                                            <td>{{ $country->reports->count() }}</td>
                                        </tr>
                                      @endif
                                    @endforeach
                                  </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

            </div><!-- /row -->
        </div><!-- /container -->
    </div><!-- /page-body -->
@endsection


@push('js')
    <script src="{{ asset('backend/dist/libs/apexcharts/dist/apexcharts.min.js') }}"></script>
    <script src="{{ asset('backend/date/moment.min.js') }}"></script>
    <script src="{{ asset('backend/date/daterangepicker.js') }}"></script>
    <!-- datepicker -->
    <script src="{{ asset('backend/date/bootstrap-datepicker.min.js') }}"></script>

    <script type="text/javascript">
        $(function() {
            let dateInterval = getQueryParameter('date_filter');
            let start = moment().startOf('last Monday');
            let end = moment().endOf('this Sunday');
            if (dateInterval) {
                dateInterval = dateInterval.split(' - ');
                start = dateInterval[0];
                end = dateInterval[1];
            }
            $('#date_filter').daterangepicker({
                "showDropdowns": true,
                "showWeekNumbers": true,
                "alwaysShowCalendars": false,
                startDate: start,
                endDate: end,
                locale: {
                    format: 'YYYY-MM-DD',
                    firstDay: 1,
                },
                ranges: {
                    'Today': [moment(), moment()],
                    'Yesterday': [moment().subtract(1, 'days'), moment().subtract(1, 'days')],
                    'Last 7 Days': [moment().subtract(6, 'days'), moment()],
                    'Last 30 Days': [moment().subtract(29, 'days'), moment()],
                    'This Month': [moment().startOf('month'), moment().endOf('month')],
                    'Last Month': [moment().subtract(1, 'month').startOf('month'), moment().subtract(1,
                        'month').endOf('month')],
                    'This Year': [moment().startOf('year'), moment().endOf('year')],
                    'Last Year': [moment().subtract(1, 'year').startOf('year'), moment().subtract(1, 'year')
                        .endOf('year')
                    ],
                    'All time': [moment().subtract(30, 'year').startOf('month'), moment().endOf('month')],
                }
            });
        });
        function getQueryParameter(name) {
            const url = window.location.href;
            name = name.replace(/[\[\]]/g, "\\$&");
            const regex = new RegExp("[?&]" + name + "(=([^&#]*)|&|#|$)"),
                results = regex.exec(url);
            if (!results) return null;
            if (!results[2]) return '';
            return decodeURIComponent(results[2].replace(/\+/g, " "));
        }
    </script>

    <!-- Click -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('click'), {
                chart:{ type:"area", fontFamily:'inherit', height:40, sparkline:{enabled:true}, animations:{enabled:false}},
                dataLabels:{ enabled:false },
                fill:{ opacity:.16, type:'solid' },
                stroke:{ width:2, lineCap:"round", curve:"smooth" },
                series:[{ name:"Clicks", data:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{ $report['click'] }},
                    @endforeach
                ]}],
                grid:{ strokeDashArray:4 },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'datetime' },
                yaxis:{ labels:{padding:4} },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        '{{ $date }}',
                    @endforeach
                ],
                colors: ["#cb0c9f"], /* Soft UI primary */
                legend:{ show:false }
            })).render();
        });
    </script>

    <!-- Unique -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('unique'), {
                chart:{ type:"area", fontFamily:'inherit', height:40, sparkline:{enabled:true}, animations:{enabled:false}},
                dataLabels:{ enabled:false },
                fill:{ opacity:.16, type:'solid' },
                stroke:{ width:2, lineCap:"round", curve:"smooth" },
                series:[{ name:"Unique", data:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{ $report['unique'] }},
                    @endforeach
                ]}],
                grid:{ strokeDashArray:4 },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'datetime' },
                yaxis:{ labels:{padding:4} },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        '{{ $date }}',
                    @endforeach
                ],
                colors: ["#17c1e8"], /* Soft UI info */
                legend:{ show:false }
            })).render();
        });
    </script>

    <!-- Conversion -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('conversion'), {
                chart:{ type:"area", fontFamily:'inherit', height:40, sparkline:{enabled:true}, animations:{enabled:false}},
                dataLabels:{ enabled:false },
                fill:{ opacity:.16, type:'solid' },
                stroke:{ width:2, lineCap:"round", curve:"smooth" },
                series:[{ name:"Conversion", data:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{ $report['conversion'] }},
                    @endforeach
                ]}],
                grid:{ strokeDashArray:4 },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'datetime' },
                yaxis:{ labels:{padding:4} },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        '{{ $date }}',
                    @endforeach
                ],
                colors: ["#82d616"], /* Soft UI success */
                legend:{ show:false }
            })).render();
        });
    </script>

    <!-- Payout -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('payout'), {
                chart:{ type:"area", fontFamily:'inherit', height:40, sparkline:{enabled:true}, animations:{enabled:false}},
                dataLabels:{ enabled:false },
                fill:{ opacity:.16, type:'solid' },
                stroke:{ width:2, lineCap:"round", curve:"smooth" },
                series:[{ name:"Payout", data:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{ $report['payout'] }},
                    @endforeach
                ]}],
                grid:{ strokeDashArray:4 },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'datetime' },
                yaxis:{ labels:{padding:4} },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        '{{ $date }}',
                    @endforeach
                ],
                colors: ["#7928ca"], /* accent */
                legend:{ show:false }
            })).render();
        });
    </script>

    <!-- Balance (design-only color) -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('balance'), {
                chart:{ type:"area", fontFamily:'inherit', height:40, sparkline:{enabled:true}, animations:{enabled:false}},
                dataLabels:{ enabled:false },
                fill:{ opacity:.16, type:'solid' },
                stroke:{ width:2, lineCap:"round", curve:"smooth" },
                series:[{ name:"Payout", data:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{ $report['payout'] }},
                    @endforeach
                ]}],
                grid:{ strokeDashArray:4 },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'datetime' },
                yaxis:{ labels:{padding:4} },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        {{$date}},
                    @endforeach
                ],
                colors: ["#1a73e8"], /* Soft UI blue */
                legend:{ show:false }
            })).render();
        });
    </script>

    <!-- Traffic Static (stacked) -->
    <script>
        document.addEventListener("DOMContentLoaded", function () {
            window.ApexCharts && (new ApexCharts(document.getElementById('traffic-static'), {
                chart:{ type:"bar", fontFamily:'inherit', height:240, parentHeightOffset:0, toolbar:{show:false}, animations:{enabled:false}, stacked:true },
                plotOptions:{ bar:{ columnWidth:'50%', borderRadius: 6 } },
                dataLabels:{ enabled:false },
                fill:{ opacity:1 },
                series:[
                    { name:"Clicks", data:[
                        @foreach($reports as $date => $report)
                            @if(count(array_filter($report)) < 1) @continue @endif
                            {{ $report['click'] }},
                        @endforeach
                    ]},
                    { name:"Unique", data:[
                        @foreach($reports as $date => $report)
                            @if(count(array_filter($report)) < 1) @continue @endif
                            {{ $report['unique'] }},
                        @endforeach
                    ]},
                    { name:"Conversion", data:[
                        @foreach($reports as $date => $report)
                            @if(count(array_filter($report)) < 1) @continue @endif
                            {{ $report['conversion'] }},
                        @endforeach
                    ]},
                ],
                grid:{ padding:{ top:-10,right:0,left:-4,bottom:-4 }, strokeDashArray:4, xaxis:{ lines:{ show:true } } },
                xaxis:{ labels:{padding:0}, tooltip:{enabled:false}, axisBorder:{show:false}, type:'category' },
                yaxis:{ labels:{ padding:4 } },
                labels:[
                    @foreach($reports as $date => $report)
                        @if(count(array_filter($report)) < 1) @continue @endif
                        '{{ $date }}',
                    @endforeach
                ],
                colors:["#cb0c9f", "#17c1e8", "#82d616"], /* Soft UI palette */
                legend:{ show:false }
            })).render();
        });
    </script>
@endpush
