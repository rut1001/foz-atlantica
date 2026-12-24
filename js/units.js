/* ============================================================
   Foz Atlântica — the 28 residences
   ------------------------------------------------------------
   Generated. `shape` is a polygon in the original pixels of the
   facade render (2688x1520), so the SVG and the image cannot
   drift apart.

   The grid was calibrated by hand in tools/grid.html, over the
   image. Each floor line carries its OWN two endpoints, because
   the camera is off-axis and the floors stand taller on the near
   side than the far one:

     left  edge, floor to floor:  139, 132, 137, 136, 149
     right edge, floor to floor:  159, 182, 170, 159, 163

   Two earlier models were wrong and both showed it on the image:
   flat lines walked off the slabs across the facade, and one
   shared slope forces identical floor heights at both ends,
   which a perspective view does not have.

   INVENTED, like every figure on this site: which unit is which
   type, per-unit areas and prices, and which are held back. The
   totals match the table on the residence page:
     T1 6 of 8,  T2 9 of 12,  T3 4 of 6,  PH 2 of 2
   ============================================================ */
window.FA_UNITS = {
 "image": {
  "src": "assets/facade/facade.jpg",
  "w": 2688,
  "h": 1520
 },
 "filmType": "T3",
 "types": {
  "T1": {
   "beds": 1,
   "baths": 1,
   "area": [
    68,
    74
   ],
   "outdoor": [
    12,
    16
   ],
   "from": 685000
  },
  "T2": {
   "beds": 2,
   "baths": 2,
   "area": [
    96,
    112
   ],
   "outdoor": [
    18,
    24
   ],
   "from": 945000
  },
  "T3": {
   "beds": 3,
   "baths": 3,
   "area": [
    138,
    156
   ],
   "outdoor": [
    28,
    36
   ],
   "from": 1340000
  },
  "PH": {
   "beds": 4,
   "baths": 4,
   "area": [
    212,
    248
   ],
   "outdoor": [
    96,
    140
   ],
   "from": 2480000
  }
 },
 "units": [
  {
   "id": "pha",
   "label": "PHA",
   "type": "PH",
   "floor": 5,
   "beds": 4,
   "baths": 4,
   "area": 248,
   "outdoor": 140,
   "price": 2730000,
   "status": "available",
   "shape": [
    [
     375,
     399
    ],
    [
     1240,
     336
    ],
    [
     1240,
     484
    ],
    [
     375,
     538
    ]
   ]
  },
  {
   "id": "phb",
   "label": "PHB",
   "type": "PH",
   "floor": 5,
   "beds": 4,
   "baths": 4,
   "area": 248,
   "outdoor": 140,
   "price": 2730000,
   "status": "available",
   "shape": [
    [
     1240,
     336
    ],
    [
     2503,
     245
    ],
    [
     2503,
     404
    ],
    [
     1240,
     484
    ]
   ]
  },
  {
   "id": "4a",
   "label": "4A",
   "type": "T3",
   "floor": 4,
   "beds": 3,
   "baths": 3,
   "area": 152,
   "outdoor": 34,
   "price": 1440000,
   "status": "sold",
   "shape": [
    [
     375,
     538
    ],
    [
     753,
     514
    ],
    [
     753,
     655
    ],
    [
     375,
     670
    ]
   ]
  },
  {
   "id": "4b",
   "label": "4B",
   "type": "T3",
   "floor": 4,
   "beds": 3,
   "baths": 3,
   "area": 152,
   "outdoor": 34,
   "price": 1440000,
   "status": "available",
   "shape": [
    [
     753,
     514
    ],
    [
     1240,
     484
    ],
    [
     1240,
     636
    ],
    [
     753,
     655
    ]
   ]
  },
  {
   "id": "4c",
   "label": "4C",
   "type": "T2",
   "floor": 4,
   "beds": 2,
   "baths": 2,
   "area": 108,
   "outdoor": 22,
   "price": 1015000,
   "status": "reserved",
   "shape": [
    [
     1240,
     484
    ],
    [
     1504,
     467
    ],
    [
     1504,
     625
    ],
    [
     1240,
     636
    ]
   ]
  },
  {
   "id": "4d",
   "label": "4D",
   "type": "T2",
   "floor": 4,
   "beds": 2,
   "baths": 2,
   "area": 108,
   "outdoor": 22,
   "price": 1015000,
   "status": "available",
   "shape": [
    [
     1504,
     467
    ],
    [
     1784,
     449
    ],
    [
     1784,
     614
    ],
    [
     1504,
     625
    ]
   ]
  },
  {
   "id": "4e",
   "label": "4E",
   "type": "T1",
   "floor": 4,
   "beds": 1,
   "baths": 1,
   "area": 72,
   "outdoor": 15,
   "price": 735000,
   "status": "available",
   "shape": [
    [
     1784,
     449
    ],
    [
     2080,
     431
    ],
    [
     2080,
     603
    ],
    [
     1784,
     614
    ]
   ]
  },
  {
   "id": "4f",
   "label": "4F",
   "type": "T1",
   "floor": 4,
   "beds": 1,
   "baths": 1,
   "area": 72,
   "outdoor": 15,
   "price": 735000,
   "status": "available",
   "shape": [
    [
     2080,
     431
    ],
    [
     2503,
     404
    ],
    [
     2503,
     586
    ],
    [
     2080,
     603
    ]
   ]
  },
  {
   "id": "3a",
   "label": "3A",
   "type": "T3",
   "floor": 3,
   "beds": 3,
   "baths": 3,
   "area": 147,
   "outdoor": 32,
   "price": 1405000,
   "status": "reserved",
   "shape": [
    [
     375,
     670
    ],
    [
     753,
     655
    ],
    [
     753,
     798
    ],
    [
     375,
     807
    ]
   ]
  },
  {
   "id": "3b",
   "label": "3B",
   "type": "T3",
   "floor": 3,
   "beds": 3,
   "baths": 3,
   "area": 147,
   "outdoor": 32,
   "price": 1405000,
   "status": "available",
   "shape": [
    [
     753,
     655
    ],
    [
     1240,
     636
    ],
    [
     1240,
     786
    ],
    [
     753,
     798
    ]
   ]
  },
  {
   "id": "3c",
   "label": "3C",
   "type": "T2",
   "floor": 3,
   "beds": 2,
   "baths": 2,
   "area": 104,
   "outdoor": 21,
   "price": 990000,
   "status": "available",
   "shape": [
    [
     1240,
     636
    ],
    [
     1504,
     625
    ],
    [
     1504,
     780
    ],
    [
     1240,
     786
    ]
   ]
  },
  {
   "id": "3d",
   "label": "3D",
   "type": "T2",
   "floor": 3,
   "beds": 2,
   "baths": 2,
   "area": 104,
   "outdoor": 21,
   "price": 990000,
   "status": "available",
   "shape": [
    [
     1504,
     625
    ],
    [
     1784,
     614
    ],
    [
     1784,
     773
    ],
    [
     1504,
     780
    ]
   ]
  },
  {
   "id": "3e",
   "label": "3E",
   "type": "T1",
   "floor": 3,
   "beds": 1,
   "baths": 1,
   "area": 71,
   "outdoor": 14,
   "price": 720000,
   "status": "available",
   "shape": [
    [
     1784,
     614
    ],
    [
     2080,
     603
    ],
    [
     2080,
     766
    ],
    [
     1784,
     773
    ]
   ]
  },
  {
   "id": "3f",
   "label": "3F",
   "type": "T1",
   "floor": 3,
   "beds": 1,
   "baths": 1,
   "area": 71,
   "outdoor": 14,
   "price": 720000,
   "status": "available",
   "shape": [
    [
     2080,
     603
    ],
    [
     2503,
     586
    ],
    [
     2503,
     756
    ],
    [
     2080,
     766
    ]
   ]
  },
  {
   "id": "2a",
   "label": "2A",
   "type": "T3",
   "floor": 2,
   "beds": 3,
   "baths": 3,
   "area": 142,
   "outdoor": 30,
   "price": 1375000,
   "status": "available",
   "shape": [
    [
     375,
     807
    ],
    [
     753,
     798
    ],
    [
     753,
     938
    ],
    [
     375,
     943
    ]
   ]
  },
  {
   "id": "2b",
   "label": "2B",
   "type": "T2",
   "floor": 2,
   "beds": 2,
   "baths": 2,
   "area": 100,
   "outdoor": 20,
   "price": 970000,
   "status": "available",
   "shape": [
    [
     753,
     798
    ],
    [
     990,
     792
    ],
    [
     990,
     935
    ],
    [
     753,
     938
    ]
   ]
  },
  {
   "id": "2c",
   "label": "2C",
   "type": "T2",
   "floor": 2,
   "beds": 2,
   "baths": 2,
   "area": 100,
   "outdoor": 20,
   "price": 970000,
   "status": "reserved",
   "shape": [
    [
     990,
     792
    ],
    [
     1240,
     786
    ],
    [
     1240,
     932
    ],
    [
     990,
     935
    ]
   ]
  },
  {
   "id": "2d",
   "label": "2D",
   "type": "T2",
   "floor": 2,
   "beds": 2,
   "baths": 2,
   "area": 100,
   "outdoor": 20,
   "price": 970000,
   "status": "available",
   "shape": [
    [
     1240,
     786
    ],
    [
     1504,
     780
    ],
    [
     1504,
     928
    ],
    [
     1240,
     932
    ]
   ]
  },
  {
   "id": "2e",
   "label": "2E",
   "type": "T2",
   "floor": 2,
   "beds": 2,
   "baths": 2,
   "area": 100,
   "outdoor": 20,
   "price": 970000,
   "status": "sold",
   "shape": [
    [
     1504,
     780
    ],
    [
     1784,
     773
    ],
    [
     1784,
     924
    ],
    [
     1504,
     928
    ]
   ]
  },
  {
   "id": "2f",
   "label": "2F",
   "type": "T1",
   "floor": 2,
   "beds": 1,
   "baths": 1,
   "area": 70,
   "outdoor": 13,
   "price": 700000,
   "status": "available",
   "shape": [
    [
     1784,
     773
    ],
    [
     2080,
     766
    ],
    [
     2080,
     921
    ],
    [
     1784,
     924
    ]
   ]
  },
  {
   "id": "2g",
   "label": "2G",
   "type": "T1",
   "floor": 2,
   "beds": 1,
   "baths": 1,
   "area": 70,
   "outdoor": 13,
   "price": 700000,
   "status": "available",
   "shape": [
    [
     2080,
     766
    ],
    [
     2503,
     756
    ],
    [
     2503,
     915
    ],
    [
     2080,
     921
    ]
   ]
  },
  {
   "id": "1a",
   "label": "1A",
   "type": "T3",
   "floor": 1,
   "beds": 3,
   "baths": 3,
   "area": 138,
   "outdoor": 28,
   "price": 1340000,
   "status": "available",
   "shape": [
    [
     375,
     943
    ],
    [
     753,
     938
    ],
    [
     753,
     1090
    ],
    [
     375,
     1092
    ]
   ]
  },
  {
   "id": "1b",
   "label": "1B",
   "type": "T2",
   "floor": 1,
   "beds": 2,
   "baths": 2,
   "area": 96,
   "outdoor": 18,
   "price": 945000,
   "status": "available",
   "shape": [
    [
     753,
     938
    ],
    [
     990,
     935
    ],
    [
     990,
     1088
    ],
    [
     753,
     1090
    ]
   ]
  },
  {
   "id": "1c",
   "label": "1C",
   "type": "T2",
   "floor": 1,
   "beds": 2,
   "baths": 2,
   "area": 96,
   "outdoor": 18,
   "price": 945000,
   "status": "available",
   "shape": [
    [
     990,
     935
    ],
    [
     1240,
     932
    ],
    [
     1240,
     1086
    ],
    [
     990,
     1088
    ]
   ]
  },
  {
   "id": "1d",
   "label": "1D",
   "type": "T2",
   "floor": 1,
   "beds": 2,
   "baths": 2,
   "area": 96,
   "outdoor": 18,
   "price": 945000,
   "status": "available",
   "shape": [
    [
     1240,
     932
    ],
    [
     1504,
     928
    ],
    [
     1504,
     1085
    ],
    [
     1240,
     1086
    ]
   ]
  },
  {
   "id": "1e",
   "label": "1E",
   "type": "T2",
   "floor": 1,
   "beds": 2,
   "baths": 2,
   "area": 96,
   "outdoor": 18,
   "price": 945000,
   "status": "available",
   "shape": [
    [
     1504,
     928
    ],
    [
     1784,
     924
    ],
    [
     1784,
     1083
    ],
    [
     1504,
     1085
    ]
   ]
  },
  {
   "id": "1f",
   "label": "1F",
   "type": "T1",
   "floor": 1,
   "beds": 1,
   "baths": 1,
   "area": 68,
   "outdoor": 12,
   "price": 685000,
   "status": "sold",
   "shape": [
    [
     1784,
     924
    ],
    [
     2080,
     921
    ],
    [
     2080,
     1081
    ],
    [
     1784,
     1083
    ]
   ]
  },
  {
   "id": "1g",
   "label": "1G",
   "type": "T1",
   "floor": 1,
   "beds": 1,
   "baths": 1,
   "area": 68,
   "outdoor": 12,
   "price": 685000,
   "status": "sold",
   "shape": [
    [
     2080,
     921
    ],
    [
     2503,
     915
    ],
    [
     2503,
     1078
    ],
    [
     2080,
     1081
    ]
   ]
  }
 ]
};
