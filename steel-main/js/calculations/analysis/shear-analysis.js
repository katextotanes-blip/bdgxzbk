// --- 1. DATABASES ---
const steelGrades = [
    { designation: "A36", Fy: 36 },
    { designation: "A53 Gr. B", Fy: 35 },
    { designation: "A992", Fy: 50 },
    { designation: "A500 Gr. B", Fy: 42 },
    { designation: "A500 Gr. C", Fy: 46 },
    { designation: "A501 Gr. A", Fy: 36 },
    { designation: "A501 Gr. B", Fy: 50 },
    { designation: "A529 Gr. 50", Fy: 50 },
    { designation: "A529 Gr. 55", Fy: 55 },
    { designation: "A1043 36", Fy: 36 },
    { designation: "A1043 50", Fy: 50 },
    { designation: "A572 Gr. 50", Fy: 50 }
];

const wShapes = [
    { shape: "W44X290", d: 43.6, tw: 0.865, bf: 15.8, tf: 1.58, h_tw: 45.0 },
    { shape: "W44X262", d: 43.3, tw: 0.785, bf: 15.8, tf: 1.42, h_tw: 49.6 },
    { shape: "W44X230", d: 42.9, tw: 0.71, bf: 15.8, tf: 1.22, h_tw: 54.8 },
    { shape: "W40X593", d: 43.0, tw: 1.79, bf: 16.7, tf: 3.23, h_tw: 19.1 },
    { shape: "W40X503", d: 42.1, tw: 1.54, bf: 16.4, tf: 2.76, h_tw: 22.3 },
    { shape: "W40X431", d: 41.3, tw: 1.34, bf: 16.2, tf: 2.36, h_tw: 25.8 },
    { shape: "W40X397", d: 41.0, tw: 1.22, bf: 16.1, tf: 2.13, h_tw: 28.6 },
    { shape: "W40X372", d: 40.6, tw: 1.16, bf: 16.0, tf: 1.93, h_tw: 30.1 },
    { shape: "W40X362", d: 40.6, tw: 1.12, bf: 15.9, tf: 1.93, h_tw: 31.3 },
    { shape: "W40X324", d: 40.2, tw: 1.0, bf: 15.9, tf: 1.73, h_tw: 35.1 },
    { shape: "W40X297", d: 39.8, tw: 0.925, bf: 15.8, tf: 1.54, h_tw: 38.2 },
    { shape: "W40X277", d: 39.7, tw: 0.83, bf: 15.8, tf: 1.42, h_tw: 42.9 },
    { shape: "W40X249", d: 39.4, tw: 0.75, bf: 15.8, tf: 1.22, h_tw: 47.7 },
    { shape: "W40X215", d: 39.0, tw: 0.65, bf: 15.8, tf: 1.02, h_tw: 55.4 },
    { shape: "W40X199", d: 38.7, tw: 0.65, bf: 15.8, tf: 0.865, h_tw: 55.0 },
    { shape: "W40X211", d: 39.5, tw: 0.75, bf: 11.8, tf: 1.18, h_tw: 47.9 },
    { shape: "W40X183", d: 39.0, tw: 0.65, bf: 11.8, tf: 0.905, h_tw: 55.5 },
    { shape: "W40X167", d: 38.6, tw: 0.65, bf: 11.8, tf: 0.745, h_tw: 54.8 },
    { shape: "W40X149", d: 38.2, tw: 0.63, bf: 11.8, tf: 0.63, h_tw: 56.1 },
    { shape: "W36X800", d: 42.6, tw: 2.38, bf: 18.0, tf: 4.29, h_tw: 13.5 },
    { shape: "W36X720", d: 41.5, tw: 2.15, bf: 17.7, tf: 3.74, h_tw: 15.0 },
    { shape: "W36X650", d: 40.5, tw: 1.97, bf: 17.5, tf: 3.23, h_tw: 16.5 },
    { shape: "W36X528", d: 39.0, tw: 1.61, bf: 17.2, tf: 2.48, h_tw: 20.3 },
    { shape: "W36X486", d: 38.4, tw: 1.46, bf: 17.0, tf: 2.2, h_tw: 22.4 },
    { shape: "W36X439", d: 37.8, tw: 1.34, bf: 16.9, tf: 1.93, h_tw: 24.5 },
    { shape: "W36X393", d: 37.4, tw: 1.22, bf: 16.8, tf: 1.69, h_tw: 27.1 },
    { shape: "W36X359", d: 37.4, tw: 1.12, bf: 16.7, tf: 1.73, h_tw: 29.3 },
    { shape: "W36X328", d: 37.1, tw: 1.02, bf: 16.6, tf: 1.57, h_tw: 32.4 },
    { shape: "W36X300", d: 36.7, tw: 0.945, bf: 16.6, tf: 1.38, h_tw: 35.1 },
    { shape: "W36X280", d: 36.5, tw: 0.885, bf: 16.6, tf: 1.26, h_tw: 37.6 },
    { shape: "W36X260", d: 36.3, tw: 0.84, bf: 16.6, tf: 1.14, h_tw: 39.8 },
    { shape: "W36X245", d: 36.1, tw: 0.8, bf: 16.6, tf: 1.02, h_tw: 41.9 },
    { shape: "W36X230", d: 35.9, tw: 0.76, bf: 16.5, tf: 0.94, h_tw: 44.1 },
    { shape: "W36X302", d: 37.3, tw: 0.945, bf: 16.7, tf: 1.68, h_tw: 33.9 },
    { shape: "W36X282", d: 37.1, tw: 0.885, bf: 16.6, tf: 1.57, h_tw: 36.4 },
    { shape: "W36X262", d: 36.9, tw: 0.84, bf: 16.6, tf: 1.46, h_tw: 38.6 },
    { shape: "W36X247", d: 36.7, tw: 0.8, bf: 16.5, tf: 1.38, h_tw: 40.7 },
    { shape: "W36X232", d: 36.5, tw: 0.76, bf: 16.5, tf: 1.26, h_tw: 43.1 },
    { shape: "W36X210", d: 36.7, tw: 0.83, bf: 12.2, tf: 1.36, h_tw: 39.3 },
    { shape: "W36X194", d: 36.5, tw: 0.765, bf: 12.1, tf: 1.26, h_tw: 43.2 },
    { shape: "W36X182", d: 36.3, tw: 0.725, bf: 12.1, tf: 1.18, h_tw: 45.6 },
    { shape: "W36X170", d: 36.2, tw: 0.68, bf: 12.0, tf: 1.1, h_tw: 48.9 },
    { shape: "W36X160", d: 36.0, tw: 0.65, bf: 12.0, tf: 1.02, h_tw: 51.4 },
    { shape: "W36X150", d: 35.8, tw: 0.625, bf: 12.0, tf: 0.94, h_tw: 53.4 },
    { shape: "W36X135", d: 35.6, tw: 0.6, bf: 12.0, tf: 0.79, h_tw: 55.4 },
    { shape: "W33X387", d: 35.1, tw: 1.26, bf: 16.2, tf: 2.13, h_tw: 23.3 },
    { shape: "W33X354", d: 34.5, tw: 1.16, bf: 16.1, tf: 1.89, h_tw: 25.5 },
    { shape: "W33X318", d: 34.0, tw: 1.06, bf: 16.0, tf: 1.65, h_tw: 28.0 },
    { shape: "W33X291", d: 33.6, tw: 0.985, bf: 15.9, tf: 1.46, h_tw: 30.1 },
    { shape: "W33X263", d: 33.3, tw: 0.885, bf: 15.8, tf: 1.34, h_tw: 33.5 },
    { shape: "W33X241", d: 33.0, tw: 0.83, bf: 15.8, tf: 1.18, h_tw: 35.7 },
    { shape: "W33X221", d: 32.8, tw: 0.775, bf: 15.8, tf: 1.06, h_tw: 38.3 },
    { shape: "W33X201", d: 33.7, tw: 0.715, bf: 15.7, tf: 1.15, h_tw: 42.6 },
    { shape: "W33X169", d: 33.8, tw: 0.67, bf: 11.5, tf: 1.22, h_tw: 45.4 },
    { shape: "W33X152", d: 33.5, tw: 0.635, bf: 11.5, tf: 1.06, h_tw: 48.0 },
    { shape: "W33X141", d: 33.3, tw: 0.605, bf: 11.5, tf: 0.96, h_tw: 50.4 },
    { shape: "W33X130", d: 33.1, tw: 0.58, bf: 11.5, tf: 0.855, h_tw: 52.6 },
    { shape: "W33X118", d: 32.9, tw: 0.55, bf: 11.5, tf: 0.74, h_tw: 55.4 },
    { shape: "W30X391", d: 32.5, tw: 1.34, bf: 15.3, tf: 2.17, h_tw: 20.0 },
    { shape: "W30X356", d: 32.1, tw: 1.22, bf: 15.2, tf: 1.93, h_tw: 22.0 },
    { shape: "W30X326", d: 31.7, tw: 1.12, bf: 15.1, tf: 1.77, h_tw: 24.1 },
    { shape: "W30X292", d: 31.3, tw: 1.0, bf: 15.0, tf: 1.58, h_tw: 27.1 },
    { shape: "W30X261", d: 31.0, tw: 0.93, bf: 15.0, tf: 1.42, h_tw: 29.2 },
    { shape: "W30X235", d: 30.7, tw: 0.83, bf: 15.0, tf: 1.26, h_tw: 32.8 },
    { shape: "W30X211", d: 30.4, tw: 0.775, bf: 15.0, tf: 1.1, h_tw: 35.1 },
    { shape: "W30X191", d: 30.0, tw: 0.71, bf: 15.0, tf: 1.06, h_tw: 38.3 },
    { shape: "W30X173", d: 30.4, tw: 0.655, bf: 15.0, tf: 1.06, h_tw: 42.2 },
    { shape: "W30X148", d: 30.3, tw: 0.65, bf: 10.5, tf: 1.18, h_tw: 41.3 },
    { shape: "W30X132", d: 30.3, tw: 0.615, bf: 10.5, tf: 1.0, h_tw: 44.5 },
    { shape: "W30X124", d: 30.2, tw: 0.585, bf: 10.5, tf: 0.93, h_tw: 46.8 },
    { shape: "W30X116", d: 30.0, tw: 0.565, bf: 10.5, tf: 0.85, h_tw: 48.4 },
    { shape: "W30X108", d: 29.8, tw: 0.545, bf: 10.5, tf: 0.76, h_tw: 50.3 },
    { shape: "W30X99", d: 29.7, tw: 0.52, bf: 10.5, tf: 0.67, h_tw: 52.8 },
    { shape: "W30X90", d: 29.5, tw: 0.47, bf: 10.4, tf: 0.61, h_tw: 58.4 },
    { shape: "W27X539", d: 31.1, tw: 1.93, bf: 15.0, tf: 3.11, h_tw: 12.3 },
    { shape: "W27X368", d: 29.1, tw: 1.34, bf: 14.3, tf: 2.13, h_tw: 17.5 },
    { shape: "W27X336", d: 28.7, tw: 1.22, bf: 14.2, tf: 1.93, h_tw: 19.3 },
    { shape: "W27X307", d: 28.3, tw: 1.12, bf: 14.1, tf: 1.77, h_tw: 21.0 },
    { shape: "W27X281", d: 28.0, tw: 1.02, bf: 14.0, tf: 1.61, h_tw: 23.2 },
    { shape: "W27X258", d: 27.8, tw: 0.945, bf: 14.0, tf: 1.5, h_tw: 25.1 },
    { shape: "W27X235", d: 27.6, tw: 0.865, bf: 14.0, tf: 1.38, h_tw: 27.5 },
    { shape: "W27X217", d: 27.3, tw: 0.83, bf: 14.0, tf: 1.26, h_tw: 28.6 },
    { shape: "W27X194", d: 27.1, tw: 0.75, bf: 14.0, tf: 1.14, h_tw: 31.7 },
    { shape: "W27X178", d: 27.8, tw: 0.725, bf: 14.0, tf: 1.19, h_tw: 33.7 },
    { shape: "W27X161", d: 27.6, tw: 0.66, bf: 14.0, tf: 1.08, h_tw: 37.0 },
    { shape: "W27X146", d: 27.4, tw: 0.605, bf: 14.0, tf: 0.975, h_tw: 40.4 },
    { shape: "W27X129", d: 27.6, tw: 0.61, bf: 10.0, tf: 1.1, h_tw: 40.5 },
    { shape: "W27X114", d: 27.3, tw: 0.57, bf: 10.1, tf: 0.93, h_tw: 43.4 },
    { shape: "W27X102", d: 27.1, tw: 0.515, bf: 10.0, tf: 0.83, h_tw: 48.0 },
    { shape: "W27X94", d: 26.9, tw: 0.49, bf: 10.0, tf: 0.74, h_tw: 50.4 },
    { shape: "W27X84", d: 26.7, tw: 0.46, bf: 10.0, tf: 0.64, h_tw: 53.6 },
    { shape: "W24X370", d: 28.0, tw: 1.52, bf: 13.7, tf: 2.72, h_tw: 14.2 },
    { shape: "W24X335", d: 27.5, tw: 1.38, bf: 13.5, tf: 2.48, h_tw: 15.6 },
    { shape: "W24X306", d: 27.0, tw: 1.26, bf: 13.4, tf: 2.24, h_tw: 17.1 },
    { shape: "W24X279", d: 26.7, tw: 1.16, bf: 13.3, tf: 2.05, h_tw: 18.6 },
    { shape: "W24X250", d: 26.3, tw: 1.04, bf: 13.2, tf: 1.89, h_tw: 20.8 },
    { shape: "W24X229", d: 26.0, tw: 0.965, bf: 13.1, tf: 1.73, h_tw: 22.4 },
    { shape: "W24X207", d: 25.7, tw: 0.87, bf: 13.0, tf: 1.54, h_tw: 24.9 },
    { shape: "W24X192", d: 25.5, tw: 0.81, bf: 13.0, tf: 1.46, h_tw: 26.7 },
    { shape: "W24X176", d: 25.2, tw: 0.75, bf: 12.9, tf: 1.34, h_tw: 28.9 },
    { shape: "W24X162", d: 25.0, tw: 0.705, bf: 12.9, tf: 1.22, h_tw: 30.7 },
    { shape: "W24X146", d: 24.7, tw: 0.65, bf: 12.9, tf: 1.09, h_tw: 33.4 },
    { shape: "W24X131", d: 24.5, tw: 0.605, bf: 12.9, tf: 0.96, h_tw: 35.8 },
    { shape: "W24X117", d: 24.3, tw: 0.55, bf: 12.8, tf: 0.85, h_tw: 39.4 },
    { shape: "W24X104", d: 24.1, tw: 0.5, bf: 12.8, tf: 0.75, h_tw: 43.1 },
    { shape: "W24X103", d: 24.5, tw: 0.55, bf: 9.0, tf: 0.98, h_tw: 39.7 },
    { shape: "W24X94", d: 24.3, tw: 0.515, bf: 9.07, tf: 0.875, h_tw: 42.4 },
    { shape: "W24X84", d: 24.1, tw: 0.47, bf: 9.02, tf: 0.77, h_tw: 46.5 },
    { shape: "W24X76", d: 23.9, tw: 0.44, bf: 8.99, tf: 0.68, h_tw: 49.8 },
    { shape: "W24X68", d: 23.7, tw: 0.415, bf: 8.97, tf: 0.585, h_tw: 52.8 },
    { shape: "W24X62", d: 23.7, tw: 0.43, bf: 7.04, tf: 0.59, h_tw: 50.7 },
    { shape: "W24X55", d: 23.6, tw: 0.395, bf: 7.01, tf: 0.505, h_tw: 54.6 },
    { shape: "W21X201", d: 23.0, tw: 0.91, bf: 12.6, tf: 1.63, h_tw: 20.6 },
    { shape: "W21X182", d: 22.6, tw: 0.83, bf: 12.5, tf: 1.46, h_tw: 22.6 },
    { shape: "W21X166", d: 22.5, tw: 0.75, bf: 12.4, tf: 1.36, h_tw: 25.1 },
    { shape: "W21X147", d: 22.1, tw: 0.72, bf: 12.5, tf: 1.15, h_tw: 26.2 },
    { shape: "W21X132", d: 21.8, tw: 0.65, bf: 12.4, tf: 1.03, h_tw: 29.1 },
    { shape: "W21X122", d: 21.7, tw: 0.6, bf: 12.4, tf: 0.93, h_tw: 31.4 },
    { shape: "W21X111", d: 21.5, tw: 0.55, bf: 12.3, tf: 0.875, h_tw: 34.3 },
    { shape: "W21X101", d: 21.4, tw: 0.5, bf: 12.3, tf: 0.8, h_tw: 37.7 },
    { shape: "W21X93", d: 21.6, tw: 0.58, bf: 8.42, tf: 0.93, h_tw: 32.8 },
    { shape: "W21X83", d: 21.4, tw: 0.515, bf: 8.36, tf: 0.835, h_tw: 37.1 },
    { shape: "W21X73", d: 21.2, tw: 0.455, bf: 8.3, tf: 0.74, h_tw: 42.1 },
    { shape: "W21X68", d: 21.1, tw: 0.43, bf: 8.27, tf: 0.685, h_tw: 44.6 },
    { shape: "W21X62", d: 21.0, tw: 0.4, bf: 8.24, tf: 0.615, h_tw: 47.9 },
    { shape: "W21X55", d: 20.8, tw: 0.375, bf: 8.22, tf: 0.522, h_tw: 51.0 },
    { shape: "W21X57", d: 21.1, tw: 0.405, bf: 6.56, tf: 0.65, h_tw: 46.5 },
    { shape: "W21X50", d: 20.8, tw: 0.38, bf: 6.53, tf: 0.535, h_tw: 49.4 },
    { shape: "W21X48", d: 20.6, tw: 0.35, bf: 8.14, tf: 0.43, h_tw: 54.1 },
    { shape: "W21X44", d: 20.7, tw: 0.35, bf: 6.5, tf: 0.45, h_tw: 53.6 },
    { shape: "W18X311", d: 22.0, tw: 1.5, bf: 12.3, tf: 2.52, h_tw: 10.1 },
    { shape: "W18X283", d: 21.4, tw: 1.34, bf: 12.2, tf: 2.28, h_tw: 11.4 },
    { shape: "W18X258", d: 20.9, tw: 1.22, bf: 12.0, tf: 2.05, h_tw: 12.5 },
    { shape: "W18X234", d: 20.4, tw: 1.1, bf: 11.9, tf: 1.77, h_tw: 13.9 },
    { shape: "W18X211", d: 19.9, tw: 1.0, bf: 11.8, tf: 1.54, h_tw: 15.3 },
    { shape: "W18X192", d: 19.5, tw: 0.925, bf: 11.7, tf: 1.34, h_tw: 16.5 },
    { shape: "W18X175", d: 19.2, tw: 0.86, bf: 11.7, tf: 1.18, h_tw: 17.8 },
    { shape: "W18X158", d: 18.9, tw: 0.81, bf: 11.6, tf: 1.06, h_tw: 18.8 },
    { shape: "W18X143", d: 18.7, tw: 0.73, bf: 11.6, tf: 0.94, h_tw: 21.1 },
    { shape: "W18X130", d: 18.6, tw: 0.67, bf: 11.6, tf: 0.85, h_tw: 23.0 },
    { shape: "W18X119", d: 19.0, tw: 0.655, bf: 11.3, tf: 1.06, h_tw: 24.3 },
    { shape: "W18X106", d: 18.7, tw: 0.59, bf: 11.2, tf: 0.94, h_tw: 27.1 },
    { shape: "W18X97", d: 18.6, tw: 0.535, bf: 11.1, tf: 0.87, h_tw: 29.9 },
    { shape: "W18X86", d: 18.4, tw: 0.48, bf: 11.1, tf: 0.77, h_tw: 33.3 },
    { shape: "W18X76", d: 18.2, tw: 0.425, bf: 11.0, tf: 0.68, h_tw: 37.8 },
    { shape: "W18X71", d: 18.5, tw: 0.495, bf: 7.64, tf: 0.81, h_tw: 32.5 },
    { shape: "W18X65", d: 18.4, tw: 0.45, bf: 7.59, tf: 0.75, h_tw: 35.8 },
    { shape: "W18X60", d: 18.2, tw: 0.415, bf: 7.56, tf: 0.695, h_tw: 39.0 },
    { shape: "W18X55", d: 18.1, tw: 0.39, bf: 7.53, tf: 0.63, h_tw: 41.5 },
    { shape: "W18X50", d: 18.0, tw: 0.355, bf: 7.5, tf: 0.57, h_tw: 45.6 },
    { shape: "W18X46", d: 18.1, tw: 0.36, bf: 6.06, tf: 0.605, h_tw: 44.5 },
    { shape: "W18X40", d: 17.9, tw: 0.315, bf: 6.02, tf: 0.525, h_tw: 51.1 },
    { shape: "W18X35", d: 17.7, tw: 0.3, bf: 6.0, tf: 0.425, h_tw: 53.5 },
    { shape: "W16X100", d: 17.0, tw: 0.585, bf: 10.4, tf: 0.985, h_tw: 24.3 },
    { shape: "W16X89", d: 16.8, tw: 0.525, bf: 10.4, tf: 0.875, h_tw: 27.2 },
    { shape: "W16X77", d: 16.5, tw: 0.455, bf: 10.3, tf: 0.76, h_tw: 31.6 },
    { shape: "W16X67", d: 16.3, tw: 0.395, bf: 10.2, tf: 0.665, h_tw: 36.6 },
    { shape: "W16X57", d: 16.4, tw: 0.43, bf: 7.12, tf: 0.715, h_tw: 33.2 },
    { shape: "W16X50", d: 16.3, tw: 0.38, bf: 7.07, tf: 0.63, h_tw: 37.8 },
    { shape: "W16X45", d: 16.1, tw: 0.345, bf: 7.04, tf: 0.565, h_tw: 41.6 },
    { shape: "W16X40", d: 16.0, tw: 0.305, bf: 7.0, tf: 0.505, h_tw: 47.1 },
    { shape: "W16X36", d: 15.9, tw: 0.295, bf: 6.99, tf: 0.43, h_tw: 48.6 },
    { shape: "W16X31", d: 15.9, tw: 0.275, bf: 5.53, tf: 0.44, h_tw: 52.4 },
    { shape: "W16X26", d: 15.7, tw: 0.25, bf: 5.5, tf: 0.345, h_tw: 57.5 },
    { shape: "W14X808", d: 22.8, tw: 4.76, bf: 16.8, tf: 4.88, h_tw: 2.12 },
    { shape: "W14X730", d: 22.4, tw: 4.29, bf: 16.7, tf: 4.69, h_tw: 2.45 },
    { shape: "W14X665", d: 21.6, tw: 4.02, bf: 16.5, tf: 4.29, h_tw: 2.62 },
    { shape: "W14X605", d: 20.9, tw: 3.74, bf: 16.4, tf: 3.94, h_tw: 2.87 },
    { shape: "W14X550", d: 20.2, tw: 3.43, bf: 16.3, tf: 3.62, h_tw: 3.19 },
    { shape: "W14X500", d: 19.6, tw: 3.19, bf: 16.2, tf: 3.27, h_tw: 3.48 },
    { shape: "W14X455", d: 19.0, tw: 2.91, bf: 16.1, tf: 3.03, h_tw: 3.86 },
    { shape: "W14X426", d: 18.7, tw: 2.68, bf: 16.0, tf: 2.84, h_tw: 4.24 },
    { shape: "W14X398", d: 18.3, tw: 2.52, bf: 15.9, tf: 2.6, h_tw: 4.54 },
    { shape: "W14X370", d: 17.9, tw: 2.36, bf: 15.8, tf: 2.44, h_tw: 4.9 },
    { shape: "W14X342", d: 17.5, tw: 2.17, bf: 15.7, tf: 2.24, h_tw: 5.41 },
    { shape: "W14X311", d: 17.1, tw: 2.01, bf: 15.7, tf: 2.05, h_tw: 5.86 },
    { shape: "W14X283", d: 16.7, tw: 1.81, bf: 15.6, tf: 1.89, h_tw: 6.54 },
    { shape: "W14X257", d: 16.4, tw: 1.61, bf: 15.6, tf: 1.73, h_tw: 7.37 },
    { shape: "W14X233", d: 16.0, tw: 1.46, bf: 15.5, tf: 1.57, h_tw: 8.16 },
    { shape: "W14X211", d: 15.7, tw: 1.3, bf: 15.5, tf: 1.42, h_tw: 9.21 },
    { shape: "W14X193", d: 15.5, tw: 1.18, bf: 15.4, tf: 1.26, h_tw: 10.2 },
    { shape: "W14X176", d: 15.2, tw: 1.06, bf: 15.3, tf: 1.14, h_tw: 11.4 },
    { shape: "W14X159", d: 15.0, tw: 0.96, bf: 15.3, tf: 1.02, h_tw: 12.6 },
    { shape: "W14X145", d: 14.8, tw: 0.86, bf: 15.3, tf: 0.94, h_tw: 14.1 },
    { shape: "W14X132", d: 14.7, tw: 0.83, bf: 14.7, tf: 1.03, h_tw: 14.3 },
    { shape: "W14X120", d: 14.5, tw: 0.74, bf: 14.7, tf: 0.94, h_tw: 16.1 },
    { shape: "W14X109", d: 14.3, tw: 0.68, bf: 14.6, tf: 0.86, h_tw: 17.5 },
    { shape: "W14X99", d: 14.2, tw: 0.615, bf: 14.6, tf: 0.78, h_tw: 19.3 },
    { shape: "W14X90", d: 14.0, tw: 0.515, bf: 14.5, tf: 0.71, h_tw: 23.3 },
    { shape: "W14X82", d: 14.3, tw: 0.51, bf: 10.1, tf: 0.855, h_tw: 23.7 },
    { shape: "W14X74", d: 14.2, tw: 0.45, bf: 10.1, tf: 0.785, h_tw: 27.0 },
    { shape: "W14X68", d: 14.0, tw: 0.415, bf: 10.0, tf: 0.72, h_tw: 29.4 },
    { shape: "W14X61", d: 13.9, tw: 0.375, bf: 10.0, tf: 0.645, h_tw: 32.7 },
    { shape: "W14X53", d: 13.9, tw: 0.37, bf: 8.06, tf: 0.66, h_tw: 32.7 },
    { shape: "W14X48", d: 13.8, tw: 0.34, bf: 8.03, tf: 0.595, h_tw: 35.8 },
    { shape: "W14X43", d: 13.7, tw: 0.305, bf: 8.0, tf: 0.53, h_tw: 40.0 },
    { shape: "W14X38", d: 14.1, tw: 0.31, bf: 6.77, tf: 0.515, h_tw: 41.5 },
    { shape: "W14X34", d: 14.0, tw: 0.285, bf: 6.75, tf: 0.455, h_tw: 45.4 },
    { shape: "W14X30", d: 13.8, tw: 0.27, bf: 6.73, tf: 0.385, h_tw: 47.6 },
    { shape: "W14X26", d: 13.9, tw: 0.255, bf: 5.03, tf: 0.42, h_tw: 50.8 },
    { shape: "W14X22", d: 13.7, tw: 0.23, bf: 5.0, tf: 0.335, h_tw: 56.4 },
    { shape: "W12X336", d: 15.4, tw: 2.13, bf: 13.3, tf: 2.36, h_tw: 4.25 },
    { shape: "W12X305", d: 15.0, tw: 1.93, bf: 13.2, tf: 2.13, h_tw: 4.8 },
    { shape: "W12X279", d: 14.6, tw: 1.73, bf: 13.1, tf: 1.93, h_tw: 5.48 },
    { shape: "W12X252", d: 14.3, tw: 1.54, bf: 13.0, tf: 1.73, h_tw: 6.27 },
    { shape: "W12X230", d: 13.9, tw: 1.42, bf: 12.9, tf: 1.57, h_tw: 6.89 },
    { shape: "W12X210", d: 13.6, tw: 1.26, bf: 12.9, tf: 1.42, h_tw: 7.82 },
    { shape: "W12X190", d: 13.4, tw: 1.14, bf: 12.8, tf: 1.3, h_tw: 8.7 },
    { shape: "W12X170", d: 13.1, tw: 1.02, bf: 12.7, tf: 1.14, h_tw: 9.8 },
    { shape: "W12X152", d: 12.9, tw: 0.91, bf: 12.6, tf: 1.02, h_tw: 11.1 },
    { shape: "W12X136", d: 12.7, tw: 0.83, bf: 12.6, tf: 0.905, h_tw: 12.3 },
    { shape: "W12X120", d: 12.5, tw: 0.75, bf: 12.5, tf: 0.81, h_tw: 13.7 },
    { shape: "W12X106", d: 12.3, tw: 0.65, bf: 12.4, tf: 0.74, h_tw: 15.9 },
    { shape: "W12X96", d: 12.2, tw: 0.59, bf: 12.4, tf: 0.65, h_tw: 17.6 },
    { shape: "W12X87", d: 12.1, tw: 0.55, bf: 12.3, tf: 0.56, h_tw: 18.9 },
    { shape: "W12X79", d: 12.4, tw: 0.51, bf: 12.1, tf: 0.735, h_tw: 20.3 },
    { shape: "W12X72", d: 12.3, tw: 0.47, bf: 12.0, tf: 0.67, h_tw: 22.2 },
    { shape: "W12X65", d: 12.1, tw: 0.39, bf: 12.0, tf: 0.605, h_tw: 26.9 },
    { shape: "W12X58", d: 12.2, tw: 0.36, bf: 10.0, tf: 0.64, h_tw: 29.4 },
    { shape: "W12X53", d: 12.1, tw: 0.345, bf: 10.0, tf: 0.575, h_tw: 30.9 },
    { shape: "W12X45", d: 12.1, tw: 0.335, bf: 8.05, tf: 0.575, h_tw: 31.8 },
    { shape: "W12X40", d: 11.9, tw: 0.295, bf: 8.01, tf: 0.515, h_tw: 36.4 },
    { shape: "W12X35", d: 12.5, tw: 0.3, bf: 6.56, tf: 0.52, h_tw: 37.6 },
    { shape: "W12X30", d: 12.3, tw: 0.26, bf: 6.52, tf: 0.44, h_tw: 43.6 },
    { shape: "W12X26", d: 12.2, tw: 0.23, bf: 6.49, tf: 0.38, h_tw: 49.3 },
    { shape: "W12X22", d: 12.3, tw: 0.26, bf: 4.03, tf: 0.425, h_tw: 42.6 },
    { shape: "W12X19", d: 12.2, tw: 0.235, bf: 4.01, tf: 0.35, h_tw: 47.4 },
    { shape: "W12X16", d: 12.0, tw: 0.22, bf: 3.99, tf: 0.265, h_tw: 50.4 },
    { shape: "W12X14", d: 11.9, tw: 0.2, bf: 3.97, tf: 0.225, h_tw: 55.6 },
    { shape: "W10X112", d: 11.4, tw: 1.04, bf: 10.4, tf: 1.25, h_tw: 7.78 },
    { shape: "W10X100", d: 11.1, tw: 0.93, bf: 10.3, tf: 1.12, h_tw: 8.74 },
    { shape: "W10X88", d: 10.8, tw: 0.83, bf: 10.3, tf: 0.99, h_tw: 9.87 },
    { shape: "W10X77", d: 10.6, tw: 0.71, bf: 10.2, tf: 0.87, h_tw: 11.6 },
    { shape: "W10X68", d: 10.4, tw: 0.65, bf: 10.1, tf: 0.77, h_tw: 12.8 },
    { shape: "W10X60", d: 10.2, tw: 0.58, bf: 10.1, tf: 0.68, h_tw: 14.4 },
    { shape: "W10X54", d: 10.1, tw: 0.5, bf: 10.0, tf: 0.615, h_tw: 16.8 },
    { shape: "W10X49", d: 10.0, tw: 0.47, bf: 10.0, tf: 0.56, h_tw: 17.9 },
    { shape: "W10X45", d: 10.1, tw: 0.35, bf: 8.02, tf: 0.62, h_tw: 24.5 },
    { shape: "W10X39", d: 9.92, tw: 0.315, bf: 7.99, tf: 0.53, h_tw: 27.3 },
    { shape: "W10X33", d: 9.73, tw: 0.29, bf: 7.96, tf: 0.435, h_tw: 29.5 },
    { shape: "W10X30", d: 10.5, tw: 0.3, bf: 5.81, tf: 0.51, h_tw: 30.6 },
    { shape: "W10X26", d: 10.3, tw: 0.26, bf: 5.77, tf: 0.44, h_tw: 35.5 },
    { shape: "W10X22", d: 10.2, tw: 0.24, bf: 5.75, tf: 0.36, h_tw: 38.3 },
    { shape: "W10X19", d: 10.2, tw: 0.25, bf: 4.02, tf: 0.395, h_tw: 36.6 },
    { shape: "W10X17", d: 10.1, tw: 0.24, bf: 4.01, tf: 0.33, h_tw: 38.1 },
    { shape: "W10X15", d: 10.0, tw: 0.23, bf: 4.0, tf: 0.27, h_tw: 39.7 },
    { shape: "W10X12", d: 9.87, tw: 0.19, bf: 3.96, tf: 0.21, h_tw: 48.0 },
    { shape: "W8X67", d: 9.0, tw: 0.81, bf: 8.28, tf: 0.935, h_tw: 8.07 },
    { shape: "W8X58", d: 8.75, tw: 0.68, bf: 8.22, tf: 0.81, h_tw: 9.61 },
    { shape: "W8X48", d: 8.5, tw: 0.55, bf: 8.11, tf: 0.685, h_tw: 11.9 },
    { shape: "W8X40", d: 8.25, tw: 0.46, bf: 8.07, tf: 0.56, h_tw: 14.3 },
    { shape: "W8X35", d: 8.12, tw: 0.395, bf: 8.02, tf: 0.495, h_tw: 16.7 },
    { shape: "W8X31", d: 8.0, tw: 0.345, bf: 8.0, tf: 0.435, h_tw: 19.1 },
    { shape: "W8X28", d: 8.06, tw: 0.345, bf: 6.54, tf: 0.465, h_tw: 19.5 },
    { shape: "W8X24", d: 7.93, tw: 0.285, bf: 6.5, tf: 0.4, h_tw: 23.6 },
    { shape: "W8X21", d: 8.28, tw: 0.25, bf: 5.27, tf: 0.4, h_tw: 28.5 },
    { shape: "W8X18", d: 8.14, tw: 0.23, bf: 5.25, tf: 0.33, h_tw: 31.0 },
    { shape: "W8X15", d: 8.11, tw: 0.245, bf: 4.02, tf: 0.315, h_tw: 29.2 },
    { shape: "W8X13", d: 7.99, tw: 0.23, bf: 4.0, tf: 0.255, h_tw: 31.1 },
    { shape: "W8X10", d: 7.89, tw: 0.17, bf: 3.94, tf: 0.205, h_tw: 42.1 },
    { shape: "W6X25", d: 6.38, tw: 0.32, bf: 6.08, tf: 0.455, h_tw: 15.6 },
    { shape: "W6X20", d: 6.2, tw: 0.26, bf: 6.02, tf: 0.365, h_tw: 19.4 },
    { shape: "W6X16", d: 6.28, tw: 0.26, bf: 4.03, tf: 0.405, h_tw: 19.9 },
    { shape: "W6X15", d: 5.99, tw: 0.23, bf: 5.99, tf: 0.26, h_tw: 22.0 },
    { shape: "W6X12", d: 6.03, tw: 0.23, bf: 4.0, tf: 0.28, h_tw: 22.5 },
    { shape: "W6X9", d: 5.9, tw: 0.17, bf: 3.94, tf: 0.215, h_tw: 30.6 },
    { shape: "W5X19", d: 5.15, tw: 0.27, bf: 5.03, tf: 0.43, h_tw: 14.8 },
    { shape: "W5X16", d: 5.01, tw: 0.24, bf: 5.0, tf: 0.36, h_tw: 16.7 },
    { shape: "W4X13", d: 4.16, tw: 0.28, bf: 4.06, tf: 0.345, h_tw: 10.9 }
];

// --- 2. DOM ELEMENTS ---
const gradeSelect = document.getElementById('gradeSelect');
const depthSelect = document.getElementById('depthSelect');
const weightSelect = document.getElementById('weightSelect');
const computeBtn = document.getElementById('compute-btn');
const resultsCard = document.getElementById('results-card');

// --- 3. INITIALIZATION & UI LOGIC ---
const E = 29000; 
const kv = 5.34; 

function init() {
    // Populate Grades
    steelGrades.forEach(grade => {
        let option = document.createElement('option');
        option.value = grade.Fy;
        option.textContent = `${grade.designation} (${grade.Fy} ksi)`;
        if(grade.designation === "A992") option.selected = true;
        gradeSelect.appendChild(option);
    });

    // Populate Depths
    const depths = [...new Set(wShapes.map(s => s.shape.split('X')[0]))];
    depths.forEach(depth => {
        let option = document.createElement('option');
        option.value = depth;
        option.textContent = depth;
        depthSelect.appendChild(option);
    });

    // Event Listeners
    depthSelect.addEventListener('change', populateWeights);
    computeBtn.addEventListener('click', runAnalysis);
}

function populateWeights() {
    weightSelect.innerHTML = '<option value="">-- Select Weight --</option>';
    const selectedDepth = depthSelect.value;
    
    if (selectedDepth === "") {
        weightSelect.disabled = true;
        return;
    }

    weightSelect.disabled = false;
    const filteredShapes = wShapes.filter(s => s.shape.startsWith(selectedDepth + 'X'));
    
    filteredShapes.forEach(shape => {
        let option = document.createElement('option');
        option.value = shape.shape;
        option.textContent = shape.shape.split('X')[1];
        weightSelect.appendChild(option);
    });
}

// --- 4. CORE CALCULATION ENGINE ---
function runAnalysis() {
    const selectedShapeName = weightSelect.value;
    const Fy = parseFloat(gradeSelect.value);

    if (!selectedShapeName || isNaN(Fy)) {
        alert("Please select a valid W-Shape and Grade.");
        return;
    }

    const section = wShapes.find(s => s.shape === selectedShapeName);
    const Aw = section.d * section.tw;
    const h_tw = section.h_tw;

    // Update Properties UI (SVG & Table)
    document.getElementById('svg-d').textContent = `d = ${section.d}"`;
    document.getElementById('svg-bf').textContent = `bf = ${section.bf}"`;
    document.getElementById('svg-tw').textContent = `tw = ${section.tw}"`;
    document.getElementById('svg-tf').textContent = `tf = ${section.tf}"`;

    document.getElementById('val-shape').textContent = section.shape;
    document.getElementById('val-d').textContent = `${section.d} in`;
    document.getElementById('val-bf').textContent = `${section.bf} in`;
    document.getElementById('val-tw').textContent = `${section.tw} in`;
    document.getElementById('val-tf').textContent = `${section.tf} in`;
    document.getElementById('val-aw').textContent = `${Aw.toFixed(2)} in²`;
    
    let Cv, phi_v, Omega_v;

    const limit1 = 2.24 * Math.sqrt(E / Fy);
    const limit2 = 1.10 * Math.sqrt((kv * E) / Fy);
    const limit3 = 1.37 * Math.sqrt((kv * E) / Fy);

    if (h_tw <= limit1) {
        phi_v = 1.00;
        Omega_v = 1.50;
        Cv = 1.00;
    } else if (h_tw <= limit2) {
        phi_v = 0.90;
        Omega_v = 1.67;
        Cv = 1.00;
    } else if (h_tw <= limit3) {
        phi_v = 0.90;
        Omega_v = 1.67;
        Cv = (1.10 * Math.sqrt((kv * E) / Fy)) / h_tw;
    } else {
        phi_v = 0.90;
        Omega_v = 1.67;
        Cv = (1.51 * E * kv) / (Math.pow(h_tw, 2) * Fy); 
    }

    const Vn = 0.6 * Fy * Aw * Cv;
    const LRFD = phi_v * Vn;
    const ASD = Vn / Omega_v;

    // Update Results UI
    document.getElementById('out-vn').textContent = Vn.toFixed(2);
    document.getElementById('out-cv').textContent = Cv.toFixed(3);
    document.getElementById('out-lrfd').textContent = `${LRFD.toFixed(2)} kips`;
    document.getElementById('out-asd').textContent = `${ASD.toFixed(2)} kips`;

    // Reveal the results card smoothly
    resultsCard.style.display = 'block';
    
    // Smooth scroll down to the results
    resultsCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

window.onload = init;
