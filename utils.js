// Simple utilities for data loading/saving shared across pages
// Exposes a global Utils object

(function() {
    // Embedded defaults (seed) so the app works offline without uploading CSVs
    // Freeze flag: when true, ignore localStorage and do not persist edits
    const FROZEN_SEED = true;
    const EMBEDDED_PROJECTS_CSV = `Sr.No,Load Type,Country,Projects,Priority,App,Dashboards,Status,Date,Project Start Date,Project End Date,project Manager,Remark
5,GH,IND,Cabin Cleaning Check,,YES,YES,LIVE,05-07-2023,05-05-2023,05-07-2023,Namith Karkera,
5,GH,IST,Cabin Cleaning Check,High,YES,YES,FRD,09-09-2025,09-09-2025,10-10-2025,Serhat Sermen,Waiting for App Translation & Airline email list from business
5,GH,BUD,Cabin Cleaning Check,,YES,YES,TBE,,,,Peter Boros,
5,GH,TZN,Cabin Cleaning Check,,YES,YES,TBE,,,,,
5,GH,CGK,Cabin Cleaning Check,,YES,YES,TBE,,,,Izzat Buchari,
5,Cargo,ISTW,Cabin Cleaning Check,,YES,YES,NA,,,,Serhat Sermen,
5,Cargo,BUDW,Cabin Cleaning Check,,YES,YES,NA,,,,Peter Boros,
5,Cargo,FRA,Cabin Cleaning Check,,YES,YES,NA,,,,Ahmet Balakci,
6,GH,IND,Cabin Item Found,,YES,YES,LIVE,25-03-2022,21-02-2022,25-03-2022,Namith Karkera,
6,GH,IST,Cabin Item Found,High,YES,YES,FRD,09-09-2025,09-09-2025,10-10-2025,Serhat Sermen,Waiting for App Translation & Airline email list from business
6,GH,BUD,Cabin Item Found,,YES,YES,TBE,,,,Peter Boros,
6,GH,TZN,Cabin Item Found,,YES,YES,TBE,,,,,
6,GH,CGK,Cabin Item Found,,YES,YES,TBE,,,,Izzat Buchari,
6,Cargo,ISTW,Cabin Item Found,,YES,YES,NA,,,,Serhat Sermen,
6,Cargo,BUDW,Cabin Item Found,,YES,YES,NA,,,,Peter Boros,
6,Cargo,FRA,Cabin Item Found,,YES,YES,NA,,,,Ahmet Balakci,
8,GH,IND,CARGO HOLD REPORTING,,YES,YES,LIVE,28-12-2023,20-11-2023,28-12-2023,Namith Karkera,
8,GH,IST,CARGO HOLD REPORTING,High,YES,YES,FRD,09-09-2025,09-09-2025,10-10-2025,Serhat Sermen,Waiting for App Translation & Airline email list from business
8,GH,BUD,CARGO HOLD REPORTING,,YES,YES,TBE,,,,Peter Boros,
8,GH,TZN,CARGO HOLD REPORTING,,YES,YES,TBE,,,,,
8,GH,CGK,CARGO HOLD REPORTING,,YES,YES,TBE,,,,Izzat Buchari,
8,Cargo,ISTW,CARGO HOLD REPORTING,,YES,YES,NA,,,,Serhat Sermen,
8,Cargo,BUDW,CARGO HOLD REPORTING,,YES,YES,NA,,,,Peter Boros,
8,Cargo,FRA,CARGO HOLD REPORTING,,YES,YES,NA,,,,Ahmet Balakci,
9,Cargo,ISTW,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,LIVE,30-07-2024,28-05-2024,30-07-2024,Serhat Sermen,
9,Cargo,FRA,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),High,YES,YES,LIVE,28-05-2024,13-12-2023,28-05-2024,Ahmet Balakci,
9,Cargo,BUDW,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,LIVE,30-07-2024,28-05-2024,30-07-2024,Peter Boros,
9,GH,IND,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,NA,,,,Namith Karkera,
9,GH,IST,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,NA,,,,Serhat Sermen,
9,GH,BUD,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,NA,,,,Peter Boros,
9,GH,TZN,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,NA,,,,,
9,GH,CGK,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),,YES,YES,NA,,,,Peter Boros,
11,GH,IND,CREST | Celebi Real-time Equipment Serviceability Tracker,,YES,YES,LIVE,14-03-2024,08-06-2023,14-03-2024,Namith Karkera,
11,GH,IST,CREST | Celebi Real-time Equipment Serviceability Tracker,,YES,YES,LIVE,03-02-2025,16-01-2025,03-02-2025,Serhat Sermen,
11,GH,BUD,CREST | Celebi Real-time Equipment Serviceability Tracker,,,YES,TBE,19-08-2024,11-08-2025,19-08-2024,Peter Boros,
11,GH,TZN,CREST | Celebi Real-time Equipment Serviceability Tracker,Medium,,YES,PIP,,,,,
11,GH,CGK,CREST | Celebi Real-time Equipment Serviceability Tracker,,,YES,TBE,,,,Izzat Buchari,
11,Cargo,ISTW,CREST | Celebi Real-time Equipment Serviceability Tracker,Medium,YES,YES,PIP,,,,Serhat Sermen,
11,Cargo,BUDW,CREST | Celebi Real-time Equipment Serviceability Tracker,,YES,YES,TBE,,,,Peter Boros,
11,Cargo,FRA,CREST | Celebi Real-time Equipment Serviceability Tracker,,YES,YES,TBE,,,,Ahmet Balakci,
13,GH,IND,Customer Penalty Tracker,,YES,NO,LIVE,16-01-2025,20-11-2024,06-01-2025,Namith Karkera,
13,GH,IST,Customer Penalty Tracker,,YES,NO,TBE,,,,Serhat Sermen,
13,GH,TZN,Customer Penalty Tracker,,,YES,TBE,,,,,
13,GH,CGK,Customer Penalty Tracker,,YES,YES,TBE,,,,Izzat Buchari,
13,GH,BUD,Customer Penalty Tracker,,YES,YES,TBE,,,,Peter Boros,
13,Cargo,FRA,Customer Penalty Tracker,,YES,YES,NA,,,,Ahmet Balakci,
13,Cargo,ISTW,Customer Penalty Tracker,,YES,YES,NA,,,,Serhat Sermen,
13,Cargo,BUDW,Customer Penalty Tracker,,YES,YES,NA,,,,Peter Boros,
14,GH,IND,Daily Ramp Safety Checklist,,YES,YES,LIVE,12-08-2021,20-07-2021,12-08-2021,Namith Karkera,
14,GH,IST,Daily Ramp Safety Checklist,,YES,YES,TBE,,,,Serhat Sermen,
14,GH,TZN,Daily Ramp Safety Checklist,Medium,,YES,PIP,,,,,
14,GH,CGK,Daily Ramp Safety Checklist,Low,,YES,PIP,,,,Izzat Buchari,
14,GH,BUD,Daily Ramp Safety Checklist,,YES,YES,TBE,,,,Peter Boros,
14,Cargo,ISTW,Daily Ramp Safety Checklist,Medium,YES,YES,PIP,,,,Serhat Sermen,
14,Cargo,FRA,Daily Ramp Safety Checklist,,YES,YES,TBE,,,,Ahmet Balakci,
14,Cargo,BUDW,Daily Ramp Safety Checklist,,YES,YES,TBE,,,,Peter Boros,
15,GH,IND,Damaged Baggage Reporting,,YES,YES,LIVE,29-08-2024,08-08-2024,29-08-2024,Namith Karkera,
15,GH,IST,Damaged Baggage Reporting,,YES,YES,TBE,,,,Serhat Sermen,
15,GH,BUD,Damaged Baggage Reporting,,YES,YES,TBE,,,,Peter Boros,
15,GH,TZN,Damaged Baggage Reporting,,YES,YES,TBE,,,,,
15,GH,CGK,Damaged Baggage Reporting,,YES,YES,TBE,,,,Izzat Buchari,
15,Cargo,FRA,Damaged Baggage Reporting,,YES,YES,NA,,,,Ahmet Balakci,
15,Cargo,ISTW,Damaged Baggage Reporting,,YES,YES,NA,,,,Serhat Sermen,
15,Cargo,BUDW,Damaged Baggage Reporting,,YES,YES,NA,,,,Peter Boros,
16,GH,IND,Damaged ULD Reporting,,YES,YES,LIVE,22-03-2022,24-01-2022,22-03-2022,Namith Karkera,
16,GH,IST,Damaged ULD Reporting,High,YES,YES,FRD,09-09-2025,09-09-2025,10-10-2025,Serhat Sermen,Waiting for App Translation & Airline email list from business
16,GH,BUD,Damaged ULD Reporting,Medium,,YES,PIP,,,,Peter Boros,
16,GH,TZN,Damaged ULD Reporting,,,YES,TBE,,,,,
16,GH,CGK,Damaged ULD Reporting,,,YES,TBE,,,,Izzat Buchari,
16,Cargo,ISTW,Damaged ULD Reporting,High,YES,YES,PIP,,,,Serhat Sermen,
16,Cargo,FRA,Damaged ULD Reporting,,YES,YES,TBE,,,,Ahmet Balakci,
16,Cargo,BUDW,Damaged ULD Reporting,,YES,YES,TBE,,,,Peter Boros,
17,GH,IND,Digital Skill Card,,YES,YES,LIVE,,,,Namith Karkera,
17,GH,IST,Digital Skill Card,,YES,YES,TBE,,,,Serhat Sermen,
17,GH,BUD,Digital Skill Card,Medium,,YES,PIP,,,,Peter Boros,
17,GH,TZN,Digital Skill Card,,,YES,TBE,,,,,
17,GH,CGK,Digital Skill Card,Medium,,YES,PIP,,,,Izzat Buchari,
17,Cargo,ISTW,Digital Skill Card,High,YES,YES,PIP,,,,Serhat Sermen,
17,Cargo,BUDW,Digital Skill Card,High,YES,YES,PIP,,,,Peter Boros,
17,Cargo,FRA,Digital Skill Card,Medium,YES,YES,PIP,,,,Ahmet Balakci,
18,GH,IND,Digitalized Daily Briefing,,YES,NO,LIVE,01-01-2023,10-11-2022,01-01-2023,Namith Karkera,
18,GH,IST,Digitalized Daily Briefing,High,YES,NO,DEV,,,,Serhat Sermen,
18,GH,BUD,Digitalized Daily Briefing,High,,YES,PIP,,,,Peter Boros,
18,GH,TZN,Digitalized Daily Briefing,,,YES,TBE,,,,,
18,GH,CGK,Digitalized Daily Briefing,Low,,YES,PIP,,,,Izzat Buchari,
18,Cargo,ISTW,Digitalized Daily Briefing,High,YES,YES,PIP,,,,Serhat Sermen,
18,Cargo,BUDW,Digitalized Daily Briefing,,YES,YES,TBE,,,,Peter Boros,
18,Cargo,FRA,Digitalized Daily Briefing,Medium,YES,YES,PIP,,,,Ahmet Balakci,
19,GH,IST,Driver Scoring Checklist,,YES,YES,LIVE,15-08-2025,04-08-2025,15-08-2025,Serhat Sermen,
19,Cargo,ISTW,Driver Scoring Checklist,High,YES,YES,PIP,,,,Serhat Sermen,
19,GH,BUD,Driver Scoring Checklist,High,YES,YES,PIP,,,,Peter Boros,
19,GH,CGK,Driver Scoring Checklist,,YES,YES,TBE,,,,Izzat Buchari,
19,GH,IND,Driver Scoring Checklist,,YES,,NA,,,,Namith Karkera,
19,Cargo,FRA,Driver Scoring Checklist,,YES,,NA,,,,Ahmet Balakci,
19,Cargo,BUDW,Driver Scoring Checklist,,YES,,NA,,,,Peter Boros,
19,GH,TZN,Driver Scoring Checklist,,YES,,TBE,,,,,
20,GH,IND,Equipment�s Rental Tracker,,YES,NO,LIVE,24-04-2025,05-03-2025,24-04-2025,Namith Karkera,
20,GH,CGK,Equipment�s Rental Tracker,,YES,YES,TBE,,,,Izzat Buchari,
20,GH,IST,Equipment�s Rental Tracker,,YES,,NA,,,,Serhat Sermen,
20,Cargo,FRA,Equipment�s Rental Tracker,,YES,,NA,,,,Ahmet Balakci,
20,GH,BUD,Equipment�s Rental Tracker,,YES,,NA,,,,Peter Boros,
20,GH,TZN,Equipment�s Rental Tracker,,YES,,NA,,,,,
20,Cargo,BUDW,Equipment�s Rental Tracker,,YES,,NA,,,,Peter Boros,
20,Cargo,ISTW,Equipment�s Rental Tracker,,YES,,NA,,,,Serhat Sermen,
23,Cargo,FRA,Frankfurt Pharma Check App,High,,YES,UAT,15-09-2025,20-05-2025,15-09-2025,Ahmet Balakci,"App is in UAT, waiting for user to go live"
23,GH,IND,Frankfurt Pharma Check App,,YES,YES,NA,,,,Namith Karkera,
23,GH,TZN,Frankfurt Pharma Check App,,YES,YES,NA,,,,,
23,GH,CGK,Frankfurt Pharma Check App,,YES,YES,NA,,,,Izzat Buchari,
23,GH,BUD,Frankfurt Pharma Check App,,YES,YES,NA,,,,Peter Boros,
23,GH,IST,Frankfurt Pharma Check App,,YES,YES,NA,,,,Serhat Sermen,
23,Cargo,BUDW,Frankfurt Pharma Check App,,YES,YES,TBE,,,,Peter Boros,
23,Cargo,ISTW,Frankfurt Pharma Check App,,YES,YES,TBE,,,,Serhat Sermen,
24,GH,IST,Global Metric Scorecard,Medium,NO,YES,DEV,18-07-2025,30-05-2025,18-07-2025,Serhat Sermen,
24,Cargo,FRA,Global Metric Scorecard,,NO,NO,NA,,,,Ahmet Balakci,
24,GH,BUD,Global Metric Scorecard,,NO,NO,NA,,,,Peter Boros,
24,GH,TZN,Global Metric Scorecard,,NO,NO,NA,,,,,
24,GH,CGK,Global Metric Scorecard,,NO,NO,NA,,,,Izzat Buchari,
24,GH,IND,Global Metric Scorecard,,YES,,NA,,,,Namith Karkera,
24,Cargo,ISTW,Global Metric Scorecard,,NO,NO,NA,,,,Serhat Sermen,
24,Cargo,BUDW,Global Metric Scorecard,,NO,NO,NA,,,,Peter Boros,
25,GH,IND,Global Operations Process Compliance,,YES,YES,LIVE,12-12-2024,14-10-2024,12-12-2024,Namith Karkera,
25,GH,IST,Global Operations Process Compliance,,YES,YES,LIVE,12-12-2024,14-10-2024,12-12-2024,Serhat Sermen,
25,GH,BUD,Global Operations Process Compliance,,YES,YES,LIVE,12-12-2024,14-10-2024,12-12-2024,Peter Boros,
25,GH,TZN,Global Operations Process Compliance,,YES,YES,LIVE,12-12-2024,14-10-2024,12-12-2024,,
25,GH,CGK,Global Operations Process Compliance,,YES,YES,LIVE,06-03-2025,24-02-2025,06-03-2025,Izzat Buchari,
25,Cargo,FRA,Global Operations Process Compliance,,YES,,NA,,,,Ahmet Balakci,
25,Cargo,BUDW,Global Operations Process Compliance,,YES,,NA,,,,Peter Boros,
25,Cargo,ISTW,Global Operations Process Compliance,,YES,,NA,,,,Serhat Sermen,
26,GH,IND,Grooming Checklist ,,YES,YES,LIVE,21-02-2024,26-12-2023,21-02-2024,Namith Karkera,
26,GH,IST,Grooming Checklist ,Medium,YES,YES,PIP,,,,Serhat Sermen,
26,GH,BUD,Grooming Checklist ,,YES,YES,TBE,,,,Peter Boros,
26,GH,TZN,Grooming Checklist ,,YES,YES,TBE,,,,,
26,GH,CGK,Grooming Checklist ,Medium,YES,YES,PIP,,,,Izzat Buchari,
26,Cargo,FRA,Grooming Checklist ,,YES,YES,TBE,,,,Ahmet Balakci,
26,Cargo,ISTW,Grooming Checklist ,,YES,YES,TBE,,,,Serhat Sermen,
26,Cargo,BUDW,Grooming Checklist ,,YES,YES,TBE,,,,Peter Boros,
27,GH,IND,GSE  Equipment Station Transfer,,YES,NO,LIVE,06-12-2023,09-10-2023,06-12-2023,Namith Karkera,
27,GH,IST,GSE  Equipment Station Transfer,,YES,NO,LIVE,06-12-2023,09-10-2023,06-12-2023,Serhat Sermen,
27,GH,BUD,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,Peter Boros,
27,GH,TZN,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,,
27,GH,CGK,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,Izzat Buchari,
27,Cargo,FRA,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,Ahmet Balakci,
27,Cargo,BUDW,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,Peter Boros,
27,Cargo,ISTW,GSE  Equipment Station Transfer,,YES,NO,TBE,,,,Serhat Sermen,
28,GH,IND,GSE Cleaning,,YES,YES,LIVE,06-01-2025,07-12-2024,06-01-2025,Namith Karkera,
28,GH,IST,GSE Cleaning,,YES,YES,LIVE,06-01-2025,07-12-2024,06-01-2025,Serhat Sermen,
28,GH,BUD,GSE Cleaning,,YES,YES,TBE,,,,Peter Boros,
28,GH,TZN,GSE Cleaning,,YES,YES,TBE,,,,,
28,GH,CGK,GSE Cleaning,,YES,YES,TBE,,,,Izzat Buchari,
28,Cargo,FRA,GSE Cleaning,,YES,,NA,,,,Ahmet Balakci,
28,Cargo,ISTW,GSE Cleaning,,YES,,NA,,,,Serhat Sermen,
28,Cargo,BUDW,GSE Cleaning,,YES,,NA,,,,Peter Boros,
29,GH,IND,GSE PDI forms,,YES,NO,LIVE,08-01-2024,11-11-2023,08-01-2024,Namith Karkera,
29,GH,IST,GSE PDI forms,,YES,NO,LIVE,08-01-2024,11-11-2023,08-01-2024,Serhat Sermen,
29,GH,BUD,GSE PDI forms,,YES,NO,TBE,,,,Peter Boros,
29,GH,TZN,GSE PDI forms,,YES,NO,TBE,,,,,
29,GH,CGK,GSE PDI forms,,YES,NO,TBE,,,,Izzat Buchari,
29,Cargo,BUDW,GSE PDI forms,,YES,NO,TBE,,,,Peter Boros,
29,Cargo,ISTW,GSE PDI forms,,YES,NO,TBE,,,,Serhat Sermen,
29,Cargo,FRA,GSE PDI forms,Low,YES,NO,PIP,,,,Ahmet Balakci,
30,GH,IND,GSE Station Inspection Visit�,,YES,NO,LIVE,22-12-2023,23-10-2023,22-12-2023,Namith Karkera,
30,GH,IST,GSE Station Inspection Visit�,,YES,NO,LIVE,22-12-2023,23-10-2023,22-12-2023,Serhat Sermen,
30,GH,BUD,GSE Station Inspection Visit�,,YES,NO,TBE,,,,Peter Boros,
30,GH,TZN,GSE Station Inspection Visit�,,YES,NO,TBE,,,,,
30,GH,CGK,GSE Station Inspection Visit�,,YES,NO,TBE,,,,Izzat Buchari,
30,Cargo,FRA,GSE Station Inspection Visit�,Medium,YES,NO,PIP,,,,Ahmet Balakci,
30,Cargo,BUDW,GSE Station Inspection Visit�,,YES,NO,TBE,,,,Peter Boros,
30,Cargo,ISTW,GSE Station Inspection Visit�,,YES,NO,TBE,,,,Serhat Sermen,
31,GH,IND,Hazard Reporting Check,,YES,YES,LIVE,01-01-2023,05-12-2022,01-01-2023,Namith Karkera,
31,GH,IST,Hazard Reporting Check,High,YES,YES,UAT,21-08-2025,29-07-2025,21-08-2025,Serhat Sermen,"App is in UAT, waiting for user to share consolidated list of hazard type & their category in turkish & in english"
31,Cargo,FRA,Hazard Reporting Check,High,YES,YES,PIP,,,,Ahmet Balakci,
31,GH,BUD,Hazard Reporting Check,High,YES,YES,LIVE,09-09-2025,29-07-2025,09-09-2025,Peter Boros,
31,GH,TZN,Hazard Reporting Check,High,YES,YES,PIP,,,,,
31,GH,CGK,Hazard Reporting Check,High,YES,YES,PIP,,,,Izzat Buchari,
31,Cargo,ISTW,Hazard Reporting Check,High,YES,YES,TBE,,,,Serhat Sermen,
31,Cargo,BUDW,Hazard Reporting Check,High,YES,YES,TBE,,,,Peter Boros,
32,GH,IND,HOTO,,YES,YES,LIVE,26-09-2022,11-07-2022,26-09-2022,Namith Karkera,
32,GH,IST,HOTO,,YES,YES,LIVE,26-09-2022,11-07-2022,26-09-2022,Serhat Sermen,
32,GH,BUD,HOTO,Medium,YES,YES,LIVE,26-09-2022,11-07-2022,26-09-2022,Peter Boros,
32,GH,TZN,HOTO,,YES,YES,TBE,,,,,
32,GH,CGK,HOTO,High,YES,YES,LIVE,26-08-2025,09-08-2025,26-08-2025,Izzat Buchari,
32,Cargo,FRA,HOTO,,YES,,NA,,,,Ahmet Balakci,
32,Cargo,BUDW,HOTO,,YES,,NA,,,,Peter Boros,
32,Cargo,ISTW,HOTO,,YES,,NA,,,,Serhat Sermen,
33,GH,BUD,MasterCard lounge survey form,,,YES,LIVE,17-12-2024,15-12-2024,17-12-2024,Peter Boros,
33,GH,IND,MasterCard lounge survey form,,YES,,NA,,,,Namith Karkera,
33,GH,IST,MasterCard lounge survey form,,YES,,NA,,,,Serhat Sermen,
33,Cargo,FRA,MasterCard lounge survey form,,YES,,NA,,,,Ahmet Balakci,
33,GH,TZN,MasterCard lounge survey form,,YES,,NA,,,,,
33,GH,CGK,MasterCard lounge survey form,,YES,,NA,,,,Izzat Buchari,
33,Cargo,BUDW,MasterCard lounge survey form,,YES,,NA,,,,Peter Boros,
33,Cargo,ISTW,MasterCard lounge survey form,,YES,,NA,,,,Serhat Sermen,
34,GH,BUD,RYAN Air GembaWalk Checklist,,,YES,LIVE,27-08-2024,27-03-2024,27-08-2024,Peter Boros,
34,GH,IND,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Namith Karkera,
34,GH,IST,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Serhat Sermen,
34,Cargo,FRA,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Ahmet Balakci,
34,GH,TZN,RYAN Air GembaWalk Checklist,,YES,,NA,,,,,
34,GH,CGK,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Izzat Buchari,
34,Cargo,BUDW,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Peter Boros,
34,Cargo,ISTW,RYAN Air GembaWalk Checklist,,YES,,NA,,,,Serhat Sermen,
36,GH,IND,Security Non-Compliance app,,YES,YES,LIVE,,,,Namith Karkera,
36,GH,IST,Security Non-Compliance app,,,YES,TBE,,,,Serhat Sermen,
36,Cargo,ISTW,Security Non-Compliance app,Medium,YES,YES,PIP,,,,Serhat Sermen,
36,GH,CGK,Security Non-Compliance app,,YES,YES,TBE,,,,Izzat Buchari,
36,Cargo,FRA,Security Non-Compliance app,,YES,,NA,,,,Ahmet Balakci,
36,GH,BUD,Security Non-Compliance app,,YES,,NA,,,,Peter Boros,
36,GH,TZN,Security Non-Compliance app,,YES,,NA,,,,,
36,Cargo,BUDW,Security Non-Compliance app,,YES,,NA,,,,Peter Boros,
38,GH,IND,Technical Equipment Inspection Form,,YES,YES,LIVE,05-12-2022,13-10-2022,05-12-2022,Namith Karkera,
38,GH,IST,Technical Equipment Inspection Form,,,YES,LIVE,05-12-2022,13-10-2022,05-12-2022,Serhat Sermen,
38,GH,BUD,Technical Equipment Inspection Form,,,YES,LIVE,05-12-2022,13-10-2022,05-12-2022,Peter Boros,
38,GH,TZN,Technical Equipment Inspection Form,,,YES,TBE,,,,,
38,GH,CGK,Technical Equipment Inspection Form,Medium,YES,YES,PIP,,,,Izzat Buchari,
38,Cargo,FRA,Technical Equipment Inspection Form,High,YES,YES,PIP,,,,Ahmet Balakci,
38,Cargo,BUDW,Technical Equipment Inspection Form,,YES,,NA,,,,Peter Boros,
38,Cargo,ISTW,Technical Equipment Inspection Form,,YES,,NA,,,,Serhat Sermen,
39,GH,IST,Uninvoiced Dashboard,,NO,YES,LIVE,13-08-2025,26-05-2025,13-08-2025,Serhat Sermen,
39,Cargo,FRA,Uninvoiced Dashboard,,NO,YES,NA,,,,Ahmet Balakci,
39,GH,BUD,Uninvoiced Dashboard,,NO,YES,LIVE,13-08-2025,26-05-2025,13-08-2025,Peter Boros,
39,GH,CGK,Uninvoiced Dashboard,,NO,YES,LIVE,13-08-2025,26-05-2025,13-08-2025,Izzat Buchari,
39,GH,TZN,Uninvoiced Dashboard,,NO,YES,LIVE,13-08-2025,26-05-2025,13-08-2025,,
39,Cargo,BUDW,Uninvoiced Dashboard,,NO,YES,NA,,,,Peter Boros,
39,Cargo,ISTW,Uninvoiced Dashboard,,NO,YES,NA,,,,Serhat Sermen,
39,GH,IND,Uninvoiced Dashboard,,NO,YES,NA,,,,Namith Karkera,`;

    const EMBEDDED_CHANGES_CSV = `CM Number,Company,Change Request Category,Project Name,Description,Requestor,Request Date,Change Item,Priority,Risk Level,Change Process Status,Implementation Status,Begin Date,End Date
CM202507/04,Global,Enhancement,Global Operations Process Compliance,"1) Airline Name Change � AnadoluJet to AJet
The system still reflected the outdated name �AnadoluJet.
2) Missing Airlines in the System
Despite prior requests, the following airlines had not been added: Iran Aseman, Sichuan Airlines, Wizz Air Budapest.",ONUR KAN �DE?,1.07.2025,PowerApps,Normal,Low,Success,Success,24.06.2025,24.06.2025
CM202507/03,Global,Enhancement,Global Operations Process Compliance,Our request to add five new questions to the existing checklist had not been implemented.,ONUR KAN �DE?,1.07.2025,PowerApps,Normal,Medium,Success,Success,24.06.2025,24.06.2025
CM202507/02,Global,Customization,HOTO,Need to update TIME ZONE to turkey in HOTO report,BERK CEM?L �ZCAN,1.07.2025,PowerApps,Normal,Low,Success,Success,2.06.2025,2.06.2025
CM202507/01,Global,Customization,GSE Cleaning,"add CLC,GCT and TBR in GSE Cleaning app",BERK CEM?L �ZCAN,1.07.2025,PowerApps,Normal,Low,Success,Success,25.06.2025,25.07.2025
CM202506/17,Global,Customization,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),Need to add additional questions for Frankfurt Latam cargo,Umut Yigit,20.06.2025,PowerApps,Normal,Medium,Success,Success,18.06.2025,19.06.2025
CM202506/02,Global,Enhancement,HOTO,"Need to add three additional questions in HOTO.

State of Charge (SOC)
Fuel level
Working Hour",BERK CEM?L �ZCAN,9.06.2025,PowerApps,Normal,Low,Success,Success,6.06.2025,9.06.2025
CM202506/01,Global,Enhancement,Global Operations Process Compliance,Airside Safety Checklist need to be added in Global Operations Process Compliance PowerApps,ONUR KAN �DE?,9.06.2025,PowerApps,Normal,Low,Success,Success,9.06.2025,9.06.2025
CM202504/47,Global,Customization,CREST | Celebi Real-time Equipement Servicability Tracker,Adding non-motorised equipment in CREST | Celebi Real-time Equipement Servicability Tracker,UMAR BHAT,29.04.2025,PowerApps,Normal,Low,Success,Success,4.04.2025,4.04.2025
CM202504/46,Global,Customization,GSE Cleaning,India technic team has asked to add equipment scheduling in GSE Cleaning PowerApps.,UMAR BHAT,29.04.2025,PowerApps,Normal,Medium,Success,Success,14.04.2025,14.04.2025
CM202504/45,Global,Enhancement,Customer Meeting Tracker,Need to add a tab to view pending action for all & for personal.,SALVIN FERNANDES,29.04.2025,PowerApps,Normal,Low,Success,Success,7.04.2025,8.04.2025
CM202503/11,Global,Enhancement,CELEBI SMART CHECK-IT (NALLIAN CHECKLIST),Need to add staff name on email notification.,VURAL ERG?N,17.03.2025,PowerApps,Normal,Low,Success,Success,3.03.2025,3.03.2025
CM202503/10,Global,Customization,Global Operations Process Compliance,Quality team had asked to add old Global Operations Process Compliance data for the month of Jan'2025 to add in new Global Operations Process Compliance PowerApps database. ,�ZGE D�ZG�N,17.03.2025,PowerApps,Normal,Medium,Success,Success,12.02.2025,13.02.2025
CM202501/30,Global,Customization,GSE Cleaning,GSE Cleaning - Need to add crew bus questionnaire,BERK CEM?L �ZCAN,28.01.2025,PowerApps,Normal,Medium,Success,Success,28.01.2025,28.01.2025
CM202501/29,Global,Customization,CREST | Celebi Real-time Equipement Servicability Tracker,"In CREST | Celebi Real-time Equipement Servicability Tracker, since snag dropdown was in only English language due to which staff were facing difficulty to raise equipment breakdown. So, Snag Dropdown is required in Turkish language",UTKU SO?UR,28.01.2025,PowerApps,Normal,Medium,Success,Success,22.01.2025,22.01.2025
,Global,Customization,Un-Invoiced ,Working to Identify and Calculate Uninvoiced SCFs missing in Database,Sinka Kriszti�n,08.09.2025,Dashboard,Normal,Medium,Success,Success,08.09.2025,`;
    const PROJECTS_KEY = 'celebi_projects_v1';
    const CHANGES_KEY = 'celebi_changes_v1';

    async function loadProjects() {
        if (!FROZEN_SEED) {
            const cached = localStorage.getItem(PROJECTS_KEY);
            if (cached) {
                try { return JSON.parse(cached); } catch (e) { /* ignore */ }
            }
        }
        // Prefer embedded CSV seed to avoid server dependency
        if (EMBEDDED_PROJECTS_CSV && EMBEDDED_PROJECTS_CSV.trim()) {
            const rows = parseCSV(EMBEDDED_PROJECTS_CSV);
            const header = rows[0] || [];
            const indexes = indexMap(header);
            const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
                .map((r, i) => ({
                    id: Date.now() + i,
                    srNo: safe(r, indexes['Sr.No']),
                    loadType: safe(r, indexes['Load Type']),
                    country: safe(r, indexes['Country']),
                    projectName: safe(r, indexes['Projects']),
                    priority: safe(r, indexes['Priority']),
                    app: safe(r, indexes['App']),
                    dashboard: safe(r, indexes['Dashboards']),
                    status: safe(r, indexes['Status']),
                    date: toISODate(safe(r, indexes['Date'])),
                    startDate: toISODate(safe(r, indexes['Project Start Date'])),
                    endDate: toISODate(safe(r, indexes['Project End Date'])),
                    manager: safe(r, indexes['project Manager']) || safe(r, indexes['Project Manager']),
                    remark: safe(r, indexes['Remark'])
                }));
            if (!FROZEN_SEED) localStorage.setItem(PROJECTS_KEY, JSON.stringify(data));
            return data;
        }
        // Fallback to fetching if available
        try {
            const text = await fetchText('Digitalization Project Master List.csv');
            const rows = parseCSV(text);
            const header = rows[0] || [];
            const indexes = indexMap(header);
            const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
                .map((r, i) => ({
                    id: Date.now() + i,
                    srNo: safe(r, indexes['Sr.No']),
                    loadType: safe(r, indexes['Load Type']),
                    country: safe(r, indexes['Country']),
                    projectName: safe(r, indexes['Projects']),
                    priority: safe(r, indexes['Priority']),
                    app: safe(r, indexes['App']),
                    dashboard: safe(r, indexes['Dashboards']),
                    status: safe(r, indexes['Status']),
                    date: toISODate(safe(r, indexes['Date'])),
                    startDate: toISODate(safe(r, indexes['Project Start Date'])),
                    endDate: toISODate(safe(r, indexes['Project End Date'])),
                    manager: safe(r, indexes['project Manager']) || safe(r, indexes['Project Manager']),
                    remark: safe(r, indexes['Remark'])
                }));
            if (!FROZEN_SEED) localStorage.setItem(PROJECTS_KEY, JSON.stringify(data));
            return data;
        } catch(err) {
            return sampleProjects();
        }
    }

    async function loadChanges() {
        if (!FROZEN_SEED) {
            const cached = localStorage.getItem(CHANGES_KEY);
            if (cached) {
                try { return JSON.parse(cached); } catch (e) { /* ignore */ }
            }
        }
        if (EMBEDDED_CHANGES_CSV && EMBEDDED_CHANGES_CSV.trim()) {
            const rows = parseCSV(EMBEDDED_CHANGES_CSV);
            const header = rows[0] || [];
            const indexes = indexMap(header);
            const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
                .map((r, i) => ({
                    id: Date.now() + i,
                    cmNumber: safe(r, indexes['CM Number']),
                    company: safe(r, indexes['Company']),
                    category: safe(r, indexes['Change Request Category']),
                    projectName: safe(r, indexes['Project Name']),
                    description: safe(r, indexes['Description']),
                    requestor: safe(r, indexes['Requestor']),
                    requestDate: toISODate(safe(r, indexes['Request Date'])),
                    changeItem: safe(r, indexes['Change Item']),
                    priority: safe(r, indexes['Priority']),
                    riskLevel: safe(r, indexes['Risk Level']),
                    processStatus: safe(r, indexes['Change Process Status']),
                    implementationStatus: safe(r, indexes['Implementation Status']),
                    beginDate: toISODate(safe(r, indexes['Begin Date'])),
                    endDate: toISODate(safe(r, indexes['End Date']))
                }));
            if (!FROZEN_SEED) localStorage.setItem(CHANGES_KEY, JSON.stringify(data));
            return data;
        }
        try {
            const text = await fetchText('Digitalization Change Master List.csv');
            const rows = parseCSV(text);
            const header = rows[0] || [];
            const indexes = indexMap(header);
            const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
                .map((r, i) => ({
                    id: Date.now() + i,
                    cmNumber: safe(r, indexes['CM Number']),
                    company: safe(r, indexes['Company']),
                    category: safe(r, indexes['Change Request Category']),
                    projectName: safe(r, indexes['Project Name']),
                    description: safe(r, indexes['Description']),
                    requestor: safe(r, indexes['Requestor']),
                    requestDate: toISODate(safe(r, indexes['Request Date'])),
                    changeItem: safe(r, indexes['Change Item']),
                    priority: safe(r, indexes['Priority']),
                    riskLevel: safe(r, indexes['Risk Level']),
                    processStatus: safe(r, indexes['Change Process Status']),
                    implementationStatus: safe(r, indexes['Implementation Status']),
                    beginDate: toISODate(safe(r, indexes['Begin Date'])),
                    endDate: toISODate(safe(r, indexes['End Date']))
                }));
            if (!FROZEN_SEED) localStorage.setItem(CHANGES_KEY, JSON.stringify(data));
            return data;
        } catch(err) {
            return sampleChanges();
        }
    }

    function saveProjects(data) {
        if (FROZEN_SEED) return; // ignore persistence
        localStorage.setItem(PROJECTS_KEY, JSON.stringify(data));
    }

    function saveChanges(data) {
        if (FROZEN_SEED) return; // ignore persistence
        localStorage.setItem(CHANGES_KEY, JSON.stringify(data));
    }

    // Import helpers when running via file://
    async function importProjectsFromFile(file) {
        if (FROZEN_SEED) return loadProjects();
        const text = await readFileAsText(file);
        const rows = parseCSV(text);
        const header = rows[0] || [];
        const indexes = indexMap(header);
        const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
            .map((r, i) => ({
                id: Date.now() + i,
                srNo: safe(r, indexes['Sr.No']),
                loadType: safe(r, indexes['Load Type']),
                country: safe(r, indexes['Country']),
                projectName: safe(r, indexes['Projects']),
                priority: safe(r, indexes['Priority']),
                app: safe(r, indexes['App']),
                dashboard: safe(r, indexes['Dashboards']),
                status: safe(r, indexes['Status']),
                date: toISODate(safe(r, indexes['Date'])),
                startDate: toISODate(safe(r, indexes['Project Start Date'])),
                endDate: toISODate(safe(r, indexes['Project End Date'])),
                manager: safe(r, indexes['project Manager']) || safe(r, indexes['Project Manager']),
                remark: safe(r, indexes['Remark'])
            }));
        saveProjects(data);
        window.dispatchEvent(new CustomEvent('projectsImported'));
        return data;
    }

    async function importChangesFromFile(file) {
        if (FROZEN_SEED) return loadChanges();
        const text = await readFileAsText(file);
        const rows = parseCSV(text);
        const header = rows[0] || [];
        const indexes = indexMap(header);
        const data = rows.slice(1).filter(r => r.length > 1 && r.join('').trim() !== '')
            .map((r, i) => ({
                id: Date.now() + i,
                cmNumber: safe(r, indexes['CM Number']),
                company: safe(r, indexes['Company']),
                category: safe(r, indexes['Change Request Category']),
                projectName: safe(r, indexes['Project Name']),
                description: safe(r, indexes['Description']),
                requestor: safe(r, indexes['Requestor']),
                requestDate: toISODate(safe(r, indexes['Request Date'])),
                changeItem: safe(r, indexes['Change Item']),
                priority: safe(r, indexes['Priority']),
                riskLevel: safe(r, indexes['Risk Level']),
                processStatus: safe(r, indexes['Change Process Status']),
                implementationStatus: safe(r, indexes['Implementation Status']),
                beginDate: toISODate(safe(r, indexes['Begin Date'])),
                endDate: toISODate(safe(r, indexes['End Date']))
            }));
        saveChanges(data);
        window.dispatchEvent(new CustomEvent('changesImported'));
        return data;
    }

    async function fetchText(path) {
        const res = await fetch(path);
        if (!res.ok) throw new Error('Failed to fetch ' + path);
        return await res.text();
    }

    // Very small CSV parser supporting quoted fields
    function parseCSV(text) {
        const rows = [];
        let row = [];
        let cur = '';
        let inQuotes = false;
        for (let i = 0; i < text.length; i++) {
            const ch = text[i];
            if (inQuotes) {
                if (ch === '"') {
                    if (text[i + 1] === '"') { cur += '"'; i++; }
                    else { inQuotes = false; }
                } else { cur += ch; }
            } else {
                if (ch === '"') inQuotes = true;
                else if (ch === ',') { row.push(cur); cur = ''; }
                else if (ch === '\n' || ch === '\r') {
                    if (cur !== '' || row.length) { row.push(cur); rows.push(row); row = []; cur = ''; }
                    // swallow \r\n
                } else { cur += ch; }
            }
        }
        if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
        return rows;
    }

    function indexMap(header) {
        const map = {};
        header.forEach((h, i) => { map[h.trim()] = i; });
        return map;
    }

    function safe(arr, idx) { return (idx != null && idx >= 0) ? (arr[idx] || '').trim() : ''; }

    function toISODate(d) {
        // Accept dd-mm-yyyy or dd.mm.yyyy or yyyy-mm-dd -> return yyyy-mm-dd
        if (!d) return '';
        const s = d.replace(/\./g, '-').replace(/\//g, '-');
        const parts = s.split('-');
        if (parts.length === 3) {
            if (parts[0].length === 4) return `${parts[0]}-${pad(parts[1])}-${pad(parts[2])}`;
            return `${parts[2]}-${pad(parts[1])}-${pad(parts[0])}`;
        }
        return d;
    }
    function pad(n){ return (n || '').toString().padStart(2, '0'); }

    function sampleProjects() {
        return [
            { id: 1, srNo: 5, loadType: 'GH', country: 'IND', projectName: 'Cabin Cleaning Check', priority: '', app: 'YES', dashboard: 'YES', status: 'LIVE', date: '2023-07-05', startDate: '2023-05-05', endDate: '2023-07-05', manager: 'Namith Karkera', remark: '' },
            { id: 2, srNo: 5, loadType: 'GH', country: 'IST', projectName: 'Cabin Cleaning Check', priority: 'High', app: 'YES', dashboard: 'YES', status: 'FRD', date: '2025-09-09', startDate: '2025-09-09', endDate: '2025-10-10', manager: 'Serhat Sermen', remark: 'Waiting for App Translation' }
        ];
    }

    function sampleChanges() {
        return [
            { id: 1, cmNumber: 'CM202507/04', company: 'Global', category: 'Enhancement', projectName: 'GOPC', description: 'Airline Name Change', requestor: 'ONUR', requestDate: '2025-07-01', changeItem: 'PowerApps', priority: 'Normal', riskLevel: 'Low', processStatus: 'Success', implementationStatus: 'Success', beginDate: '2025-06-24', endDate: '2025-06-24' }
        ];
    }

    function readFileAsText(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = () => reject(reader.error);
            reader.onload = () => resolve(String(reader.result || ''));
            reader.readAsText(file);
        });
    }

    window.Utils = {
        loadProjects,
        loadChanges,
        saveProjects,
        saveChanges,
        parseCSV,
        importProjectsFromFile,
        importChangesFromFile
    };
})();


