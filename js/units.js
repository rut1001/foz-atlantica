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
     right edge, floor to floor:  175, 152, 182, 159, 163

   An earlier version used one shared slope for every line. That
   forces identical floor heights at both ends, which is wrong
   for a perspective view, and it showed: the lower lines walked
   off their slabs across the facade.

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
     334
    ],
    [
     1240,
     488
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
     334
    ],
    [
     2395,
     247
    ],
    [
     2395,
     422
    ],
    [
     1240,
     488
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
     516
    ],
    [
     753,
     652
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
     516
    ],
    [
     1240,
     488
    ],
    [
     1240,
     629
    ],
    [
     753,
     652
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
     488
    ],
    [
     1504,
     473
    ],
    [
     1504,
     616
    ],
    [
     1240,
     629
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
     473
    ],
    [
     1784,
     457
    ],
    [
     1784,
     603
    ],
    [
     1504,
     616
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
     457
    ],
    [
     2080,
     440
    ],
    [
     2080,
     589
    ],
    [
     1784,
     603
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
     440
    ],
    [
     2395,
     422
    ],
    [
     2395,
     574
    ],
    [
     2080,
     589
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
     652
    ],
    [
     753,
     797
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
     652
    ],
    [
     1240,
     629
    ],
    [
     1240,
     785
    ],
    [
     753,
     797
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
     629
    ],
    [
     1504,
     616
    ],
    [
     1504,
     778
    ],
    [
     1240,
     785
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
     616
    ],
    [
     1784,
     603
    ],
    [
     1784,
     771
    ],
    [
     1504,
     778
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
     603
    ],
    [
     2080,
     589
    ],
    [
     2080,
     764
    ],
    [
     1784,
     771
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
     589
    ],
    [
     2395,
     574
    ],
    [
     2395,
     756
    ],
    [
     2080,
     764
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
     797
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
     797
    ],
    [
     990,
     791
    ],
    [
     990,
     934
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
     791
    ],
    [
     1240,
     785
    ],
    [
     1240,
     931
    ],
    [
     990,
     934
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
     785
    ],
    [
     1504,
     778
    ],
    [
     1504,
     927
    ],
    [
     1240,
     931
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
     778
    ],
    [
     1784,
     771
    ],
    [
     1784,
     923
    ],
    [
     1504,
     927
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
     771
    ],
    [
     2080,
     764
    ],
    [
     2080,
     919
    ],
    [
     1784,
     923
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
     764
    ],
    [
     2395,
     756
    ],
    [
     2395,
     915
    ],
    [
     2080,
     919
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
     1089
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
     934
    ],
    [
     990,
     1088
    ],
    [
     753,
     1089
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
     934
    ],
    [
     1240,
     931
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
     931
    ],
    [
     1504,
     927
    ],
    [
     1504,
     1084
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
     927
    ],
    [
     1784,
     923
    ],
    [
     1784,
     1082
    ],
    [
     1504,
     1084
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
     923
    ],
    [
     2080,
     919
    ],
    [
     2080,
     1080
    ],
    [
     1784,
     1082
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
     919
    ],
    [
     2395,
     915
    ],
    [
     2395,
     1078
    ],
    [
     2080,
     1080
    ]
   ]
  }
 ]
};
