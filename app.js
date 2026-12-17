
/* ============================================================
   RMC-SCSS Client Application
   ============================================================ */

var STATE = {
  user: null,
  authToken: null,
  wards: [],
  diseases: [],
  healthCentres: [],
  hospitals: [],
  pendingAge: { YELLOW_AFTER_DAYS: 1, RED_AFTER_DAYS: 3 },
  currentPage: 'home',
  lang: 'en'
};

var APP_BUILD = 'v39-2026-12-14-alerts3';
console.log('RMC-SCSS build:', APP_BUILD);

/* ============================================================
   TRANSLATIONS (English / Gujarati)
   ------------------------------------------------------------
   Covers the login screen, header/nav, Home, Unknown Cases, My
   Pending Case, My Investigation Pending Case, Completed Cases,
   Dashboard, the Claim/Confirm Case/Investigation modals, and
   common table/button text - the screens field staff (Supervisors
   / Malaria Inspectors) use most. Admin-only screens (New Case,
   Reports, Settings) and server-generated messages (toasts, save
   confirmations) stay English-only for now.
   ============================================================ */
var I18N = {
  en: {
    loginTitle: 'RMC-SCSS Login', orgSubtitle: 'Health Branch \u00b7 Vector-Borne Disease Surveillance',
    yourName: 'User ID', pin: 'PIN', logIn: 'Log In', logOut: 'Log Out',
    welcomeComma: 'Welcome,', aboutTitle: 'About RMC-SCSS',
    unknownCasesTitle: 'Unknown Cases', unknownCasesSub: 'Cases awaiting ward assignment',
    caseId: 'Case ID', patient: 'Patient', disease: 'Disease', mobile: 'Mobile', address: 'Address',
    status: 'Status', date: 'Date', action: 'Action', wardPendingOverview: 'Ward-wise Pending Overview',
    allDiseases: 'All Diseases', age: 'Age', ward: 'Ward', pending: 'Pending',
    myInvPendingTitle: 'My Investigation Pending Case', myInvPendingSub: 'Confirmed cases awaiting the field investigation form',
    wardInvOverview: 'Ward-wise Investigation Overview',
    completedCasesTitle: 'Completed Cases', completedCasesSub: 'Finalized investigations',
    clear: 'Clear', exportCsv: 'Export CSV', healthCentre: 'Health Centre', investigationDate: 'Investigation Date',
    report: 'Report', dashboardTitle: 'Dashboard', diseaseWiseCases: 'Disease-wise Cases',
    wardWiseLoad: 'Ward-wise Case Load (High-Risk Ranking)', statusDistribution: 'Status Distribution',
    monthlyTrend: 'Monthly Trend', claimCaseTitle: 'Claim Case', assignToWard: 'Assign to Ward', cancel: 'Cancel',
    confirmCaseTitle: 'Confirm Case', caseStatus: 'Case Status', select: 'Select',
    statusCaseConfirmed: 'Case Confirmed', statusPatientNotFound: 'Patient Not Found', statusOutOfCity: 'Out Of City',
    statusWrongNumber: 'Wrong Number', statusDuplicateCase: 'Duplicate Case', remarks: 'Remarks',
    confirmCaseFootnote: 'Choosing "Case Confirmed" will unlock the full field investigation form as a next step. Any other status closes this case immediately.',
    confirm: 'Confirm', caseInvestigation: 'Case Investigation',
    invOnlyDateRequired: 'Only <strong>Investigation Date</strong> is required. Fill in whatever else you have on hand \u2014 you can always reopen this and add more later.',
    caseAndPatientDetails: 'Case & Patient Details', caseType: 'Case Type', familyMembers: 'Family Members',
    occupation: 'Occupation', workAddress: 'Work / Occupation Address',
    illnessTravelEpi: 'Illness, Travel & Epidemiology', feverOnsetDate: 'Fever Onset Date', otherSymptoms: 'Other Symptoms',
    hospitalTreatmentTaken: 'Hospital (treatment taken)', currentLocation: 'Current Location', ifOtherAddress: 'If Other, Address',
    traveledLast15Days: 'Traveled outside in last 15 days?', travelDate: 'Travel Date', travelPlace: 'Travel Place',
    cameForTreatment: 'Came from outside for treatment?', fromPlace: 'From Place',
    similarIllnessNearby: 'Similar illness nearby/in household', rtpcrDetails: 'RT-PCR Study Details',
    fieldWorkDone: 'Field Work Done', fieldWorkers: 'Field Workers (SFW / FW / Volunteer names)',
    survey: 'Survey', surveyed: 'Surveyed', positive: 'Positive',
    indoorHouses: 'Indoor Houses / \u0a87\u0aa8\u0acd\u0aa1\u0acb\u0AB0', containers: 'Containers / \u0aaa\u0abe\u0aa4\u0acd\u0AB0\u0acb', pera: 'Pera / \u0aaa\u0AC7\u0AB0\u0abe',
    foggingSurveyed: 'Fogging Surveyed', foggingDone: 'Fogging Done', machinesUsed: 'Machines Used',
    noticesIssued: 'Notices Issued', fineAmount: 'Fine Amount', bloodSlides: 'Blood Slides', other: 'Other',
    remarksInformantFollowup: 'Remarks, Informant & Follow-up', specialRemarks: 'Special Remarks',
    informantName: 'Informant Name', relationToPatient: 'Relation to Patient', followupRequired: 'Follow-up Required',
    followupDate: 'Follow-up Date', generalRemarks: 'General Remarks', saveInvestigation: 'Save Investigation',
    enterFullName: 'Enter your User ID', pinPlaceholder: '4-6 digit PIN',
    searchPlaceholder: 'Search by Case ID, Patient, Mobile...', typeToSearch: 'Type to search or select',
    navHome: 'Home', navUnknown: 'Unknown Cases', navMyPending: 'My Pending Case', navMyInvPending: 'My Investigation Pending Case',
    navCompleted: 'Completed', navDashboard: 'Dashboard', navNewCase: 'New Case', navCases: 'Pending Case',
    navReports: 'Reports', navSettings: 'Settings',
    homeUnknown: 'Unknown Cases', homeMyPending: 'My Pending Case', homeMyInvPending: 'My Investigation Pending Case',
    btnClaim: 'Claim', btnConfirmCase: 'Confirm Case', btnInvestigate: 'Investigate', btnCall: 'Call', btnEdit: 'Edit', btnView: 'View',
    changePin: 'Change PIN', currentPin: 'Current PIN', newPin: 'New PIN (4-6 digits)', confirmNewPin: 'Confirm New PIN', save: 'Save',
    editPatientDetails: 'Edit patient details (if the name or address is wrong or incomplete)', patientName: 'Patient Name', gender: 'Gender',
    navLabs: 'Hospitals / Labs',
    navLabCases: 'My Submitted Cases',
    navLabNew: 'Submit New Case',
    labStatusConfirmed: 'Confirmed',
    labStatusUntraced: 'Not Confirmed / Untraceable',
    labStatusPending: 'Pending Verification',
    labTotalSubmitted: 'Total Submitted',
    labNoCases: 'No cases submitted yet.',
    labsSub: 'Private hospitals and labs that report cases directly into the system',
    labAdd: '+ Add Hospital / Lab',
    labModalAdd: 'Add Hospital / Lab',
    labModalEdit: 'Edit Hospital / Lab',
    labName: 'Hospital / Lab Name',
    labType: 'Type',
    labTypeHospital: 'Hospital',
    labTypeLab: 'Laboratory',
    labContact: 'Contact Mobile',
    labUserId: 'User ID',
    labCases: 'Cases',
    labGenerate: 'Generate',
    labPinNew: 'Give this PIN and the User ID to the Hospital / Lab. They can change the PIN after logging in.',
    labPinEdit: 'Leave the PIN blank to keep the current one.',
    labLoginDetails: 'Login details',
    labShareNote: 'Share these with the Hospital / Lab. They log in with the User ID (not the long name) plus this PIN, and can change the PIN after logging in (Change PIN).',
    labSubmitCase: 'Submit Case',
    labReportDate: 'Report / Test Date',
    testType: 'Test Type',
    labRequiredNote: 'All fields except Remarks are required. Submitted cases are checked by the health team and will show here as Confirmed or Not Confirmed / Untraceable.',
    labCasesBy: 'Cases submitted by {name}',
    wardChangeHint: 'Change the ward only if the patient lives in a different ward. The case will be transferred straight to that ward.',
    transferNotice: 'This case will be transferred to {ward}. A supervisor of that ward will confirm it. No case status is needed here.',
    transferCase: 'Transfer Case',
    exportPdf: 'Export PDF',
    generating: 'Generating...',
    navContact: 'Contact Details',
    contactSub: 'For any query or problem, please contact the Admin.',
    contactWho: 'Admin — Health Branch, RMC',
    contactEmail: 'Email',
    contactVersion: 'App version',
    contactSend: 'Send Email',
    contactTips: 'In your email, please write your User ID, name, ward and the Case ID (if it is about a case). Never write your PIN.',
    loginHint: 'Use the User ID given by Admin (staff can also use their name).',
    needHelp: 'Need help? Contact Admin:',
    labUserIdOpt: 'User ID (optional)',
    labUserIdHint: 'A short ID the lab will use to log in (3-20 letters or numbers). Leave blank for an automatic ID like LAB003. The full lab name is kept separately and is not needed to log in.',
    labAgeNote: 'Only cases with a report / test date in the last {days} days can be added.',
    labDateRequired: 'Please enter the report / test date.',
    labDateTooOld: 'Cases whose report / test date is more than {days} days old cannot be added. If this case still needs to be reported, please contact the Admin.',
    labDateFuture: 'The report / test date cannot be in the future.',
    sex: 'Sex',
    hospital: 'Hospital',
    tabHome: 'Home',
    tabNew: 'New Case',
    tabUnknown: 'Unknown',
    tabPending: 'Pending',
    tabInvest: 'Investigate',
    tabCompleted: 'Completed',
    tabDashboard: 'Dashboard',
    tabReports: 'Reports',
    tabLabs: 'Labs',
    tabSettings: 'Settings',
    tabContact: 'Contact',
    tabMyCases: 'My Cases',
    tabSubmit: 'Submit',
    tabMore: 'More',
    wardsWord: 'wards',
    aboutBody: "This system digitizes reporting, assignment, investigation and monitoring of vector-borne disease cases (Dengue, Malaria, Chikungunya) for Rajkot Municipal Corporation's Urban Malaria Scheme. Use the tabs to move between sections.",
    updateInvestigation: 'Update Investigation',
    btnUpdate: 'Update',
    invLastUpdated: 'Last updated as on {when}',
    invLastUpdatedBy: 'Last updated as on {when} by {name}',
    nfReason: 'Reason (patient not found)',
    nfr_address: 'Incomplete address',
    nfr_wrongMobile: 'Mobile number wrong',
    nfr_noAnswer: 'Call not received',
    nfr_switchedOff: 'Mobile switched off / not reachable',
    nfr_locked: 'House locked / patient not at address',
    nfr_shifted: 'Patient shifted - new address unknown',
    nfr_other: 'Other (describe in Remarks)',
    nfr_otherShort: 'Other',
    nfReasonRequired: 'Please select the reason the patient could not be found.',
    nfOtherNeedsRemarks: 'Please describe the reason in Remarks.',
    outAddress: 'Out-of-city address',
    outStay: 'Period of stay',
    outStayPlaceholder: 'e.g. 15 Nov to 15 Dec, or since October',
    outInfo: 'Other information',
    outRequired: 'Please enter the out-of-city address and the period of stay.',
    labReason: 'Reason',
    wrongClaim: 'Wrong Claim',
    wrongClaimTitle: 'Wrong Claim?',
    wrongClaimText: 'This case will go back to Unknown Cases so the right ward can claim it. It will no longer be in your pending list.',
    wrongClaimNote: 'Reason (optional)',
    wrongClaimBtn: 'Send back to Unknown Cases',
    alertTitle: 'New case reported',
    alertNewUnknown: '{n} new case(s) waiting in Unknown Cases',
    alertView: 'View',
    alertsOn: 'Alerts: On',
    alertsOff: 'Alerts: Off',
    notifyEnable: 'Show phone notifications',
    notifyBlocked: 'Phone notifications are blocked in the browser settings',
    emailAlertsOn: 'Email alerts: On',
    emailAlertsOff: 'Email alerts: Off',
    installApp: 'Install app on this phone',
    installIosHint: 'iPhone: tap the Share button, then "Add to Home Screen".',
    areaSociety: 'Area / Society', areaPlaceholder: 'Type to search or add area / society',
    areaCreateNew: 'Create new society “{name}” in {ward}', areaWiseLoad: 'Area-wise Case Load (High-Risk Areas)',
    areaNote: 'Ranked by confirmed cases per area / society. The area is recorded when a case is confirmed.',
    areaRequired: 'Please select the area / society from the list, or create a new one.', areaNoData: 'No area data yet.'
  },
  gu: {
    loginTitle: 'RMC-SCSS લોગિન', orgSubtitle: 'હેલ્થ બ્રાન્ચ · વાહકજન્ય રોગ નિયંત્રણ',
    yourName: 'યુઝર ID', pin: 'પિન',
    logIn: 'લોગિન કરો', logOut: 'લોગ આઉટ',
    welcomeComma: 'સ્વાગત છે,', aboutTitle: 'RMC-SCSS વિશે',
    unknownCasesTitle: 'અજ્ઞાત કેસો', unknownCasesSub: 'વોર્ડ સોંપણીની રાહ જોતા કેસો',
    caseId: 'કેસ ID', patient: 'દર્દી',
    disease: 'રોગ', mobile: 'મોબાઈલ',
    address: 'સરનામું', status: 'સ્થિતિ',
    date: 'તારીખ', action: 'ક્રિયા',
    wardPendingOverview: 'વોર્ડ પ્રમાણે પેન્ડિંગ ઝાંખી', allDiseases: 'બધા રોગો',
    age: 'ઉંમર', ward: 'વોર્ડ',
    pending: 'પેન્ડિંગ', myInvPendingTitle: 'મારા ઈન્વેસ્ટીગેશન પેન્ડિંગ કેસ',
    myInvPendingSub: 'ફિલ્ડ ઈન્વેસ્ટીગેશન ફોર્મની રાહ જોતા કન્ફર્મ કેસ', wardInvOverview: 'વોર્ડ પ્રમાણે ઈન્વેસ્ટીગેશન ઝાંખી',
    completedCasesTitle: 'પૂર્ણ થયેલા કેસ', completedCasesSub: 'પૂર્ણ થયેલ ઈન્વેસ્ટીગેશન',
    clear: 'સાફ કરો', exportCsv: 'CSV ડાઉનલોડ',
    healthCentre: 'હેલ્થ સેન્ટર', investigationDate: 'ઈન્વેસ્ટીગેશન તારીખ',
    report: 'રિપોર્ટ', dashboardTitle: 'ડેશબોર્ડ',
    diseaseWiseCases: 'રોગ પ્રમાણે કેસ', wardWiseLoad: 'વોર્ડ પ્રમાણે કેસ (વધુ જોખમ ક્રમ)',
    statusDistribution: 'સ્થિતિ વિતરણ', monthlyTrend: 'માસિક વલણ',
    claimCaseTitle: 'કેસ ક્લેમ કરો', assignToWard: 'વોર્ડ સોંપો',
    cancel: 'રદ કરો', confirmCaseTitle: 'કેસ કન્ફર્મ કરો',
    caseStatus: 'કેસની સ્થિતિ', select: 'પસંદ કરો',
    statusCaseConfirmed: 'કેસ કન્ફર્મ', statusPatientNotFound: 'દર્દી મળ્યા નહીં',
    statusOutOfCity: 'શહેર બહાર', statusWrongNumber: 'ખોટો નંબર',
    statusDuplicateCase: 'ડુપ્લિકેટ કેસ', remarks: 'નોંધ',
    confirmCaseFootnote: '"કેસ કન્ફર્મ" પસંદ કરવાથી આગળના પગલા તરીકે સંપૂર્ણ ફિલ્ડ ઈન્વેસ્ટીગેશન ફોર્મ ખુલશે. બીજી કોઈ પણ સ્થિતિ પસંદ કરવાથી આ કેસ તરત જ બંધ થઈ જશે.', confirm: 'કન્ફર્મ કરો',
    caseInvestigation: 'કેસ ઈન્વેસ્ટીગેશન', invOnlyDateRequired: 'ફક્ત <strong>ઈન્વેસ્ટીગેશન તારીખ</strong> જરૂરી છે. તમારી પાસે જે માહિતી હોય તે ભરો — તમે પછીથી ફરીથી ખોલીને વધુ માહિતી ઉમેરી શકો છો.',
    caseAndPatientDetails: 'કેસ તથા દર્દીની વિગત', caseType: 'કેસનો પ્રકાર',
    familyMembers: 'કુટુંબના સભ્યો', occupation: 'કામગીરીની વિગત',
    workAddress: 'કામગીરીનું સરનામું', illnessTravelEpi: 'બિમારી, પ્રવાસ તથા રોગચાળાની વિગત',
    feverOnsetDate: 'તાવ આવવાની તારીખ', otherSymptoms: 'તાવના બીજા લક્ષણો',
    hospitalTreatmentTaken: 'સારવાર લીધેલ હોસ્પિટલ', currentLocation: 'હાલમાં ક્યાં છે',
    ifOtherAddress: 'અન્ય હોય તો, સરનામું', traveledLast15Days: 'છેલ્લા ૧૫ દિવસમાં બહારગામ ગયેલ છે?',
    travelDate: 'પ્રવાસ તારીખ', travelPlace: 'પ્રવાસ સ્થળ (ગામે)',
    cameForTreatment: 'બહારગામથી સારવાર માટે આવેલ છે?', fromPlace: 'ગામેથી',
    similarIllnessNearby: 'ઘરમાં કે આજુબાજુ સમાન બિમારી', rtpcrDetails: 'આર.ટી.પી.સી.આર અભ્યાસની વિગત',
    fieldWorkDone: 'કેસમાં કરેલ કામગીરી', fieldWorkers: 'ફિલ્ડ વર્કર (SFW/FW/સ્વયંસેવક નામ)',
    survey: 'સર્વે', surveyed: 'સર્વે થયેલ',
    positive: 'પોઝીટીવ', indoorHouses: 'ઈન્ડોરના ઘર',
    containers: 'પાત્રો', pera: 'પેરા',
    foggingSurveyed: 'ફોગીંગ સર્વે', foggingDone: 'ફોગીંગ થયેલ ઘર',
    machinesUsed: 'મશીનની સંખ્યા', noticesIssued: 'નોટીસ',
    fineAmount: 'દંડ', bloodSlides: 'બ્લડ સ્લાઇડ',
    other: 'અન્ય', remarksInformantFollowup: 'નોંધ, માહિતી આપનાર તથા ફોલો-અપ',
    specialRemarks: 'વિશેષ નોંધ', informantName: 'માહિતી આપનારનું નામ',
    relationToPatient: 'દર્દી સાથે સંબંધ', followupRequired: 'ફોલો-અપ જરૂરી છે?',
    followupDate: 'ફોલો-અપ તારીખ', generalRemarks: 'સામાન્ય નોંધ',
    saveInvestigation: 'ઈન્વેસ્ટીગેશન સેવ કરો', enterFullName: 'તમારું યુઝર ID લખો',
    pinPlaceholder: '૪-૬ અંકનો પિન', searchPlaceholder: 'કેસ ID, દર્દી, મોબાઈલ દ્વારા શોધો...',
    typeToSearch: 'શોધવા અથવા પસંદ કરવા ટાઈપ કરો', navHome: 'હોમ',
    navUnknown: 'અજ્ઞાત કેસો', navMyPending: 'મારો પેન્ડિંગ કેસ',
    navMyInvPending: 'મારા ઈન્વેસ્ટીગેશન પેન્ડિંગ કેસ', navCompleted: 'પૂર્ણ',
    navDashboard: 'ડેશબોર્ડ', navNewCase: 'નવો કેસ',
    navCases: 'પેન્ડિંગ કેસ', navReports: 'રિપોર્ટ',
    navSettings: 'સેટિંગ', homeUnknown: 'અજ્ઞાત કેસો',
    homeMyPending: 'મારો પેન્ડિંગ કેસ', homeMyInvPending: 'મારા ઈન્વેસ્ટીગેશન પેન્ડિંગ કેસ',
    btnClaim: 'ક્લેમ કરો', btnConfirmCase: 'કેસ કન્ફર્મ કરો',
    btnInvestigate: 'ઈન્વેસ્ટીગેશન', btnCall: 'કોલ કરો',
    btnEdit: 'સુધારો', btnView: 'જુઓ',
    changePin: 'પિન બદલો', currentPin: 'હાલનો પિન', newPin: 'નવો પિન (૪-૬ અંક)', confirmNewPin: 'નવો પિન ફરીથી લખો', save: 'સેવ કરો',
    editPatientDetails: 'દર્દીની વિગત સુધારો (નામ કે સરનામું ખોટું કે અધૂરું હોય તો)', patientName: 'દર્દીનું નામ', gender: 'જાતિ',
    navLabs: 'હોસ્પિટલ / લેબ',
    navLabCases: 'મારા નોંધાવેલ કેસ',
    navLabNew: 'નવો કેસ નોંધાવો',
    labStatusConfirmed: 'કન્ફર્મ',
    labStatusUntraced: 'કન્ફર્મ નથી / મળ્યા નહીં',
    labStatusPending: 'ચકાસણી બાકી',
    labTotalSubmitted: 'કુલ નોંધાવેલ',
    labNoCases: 'હજી કોઈ કેસ નોંધાવ્યો નથી.',
    labsSub: 'સીધા સિસ્ટમમાં કેસ નોંધાવતી ખાનગી હોસ્પિટલ અને લેબ',
    labAdd: '+ હોસ્પિટલ / લેબ ઉમેરો',
    labModalAdd: 'હોસ્પિટલ / લેબ ઉમેરો',
    labModalEdit: 'હોસ્પિટલ / લેબ સુધારો',
    labName: 'હોસ્પિટલ / લેબનું નામ',
    labType: 'પ્રકાર',
    labTypeHospital: 'હોસ્પિટલ',
    labTypeLab: 'લેબોરેટરી',
    labContact: 'સંપર્ક મોબાઈલ',
    labUserId: 'યુઝર ID',
    labCases: 'કેસ',
    labGenerate: 'બનાવો',
    labPinNew: 'આ પિન અને યુઝર ID હોસ્પિટલ / લેબને આપો. લોગિન પછી તેઓ પિન બદલી શકે છે.',
    labPinEdit: 'હાલનો પિન રાખવા માટે પિન ખાલી રાખો.',
    labLoginDetails: 'લોગિન વિગત',
    labShareNote: 'આ વિગત હોસ્પિટલ / લેબને આપો. તેઓ યુઝર ID (લાંબા નામથી નહીં) અને આ પિનથી લોગિન કરશે, અને લોગિન પછી "પિન બદલો" થી પિન બદલી શકે છે.',
    labSubmitCase: 'કેસ નોંધાવો',
    labReportDate: 'રિપોર્ટ / ટેસ્ટ તારીખ',
    testType: 'ટેસ્ટનો પ્રકાર',
    labRequiredNote: 'નોંધ સિવાયની બધી વિગત જરૂરી છે. નોંધાવેલ કેસ આરોગ્ય ટીમ તપાસશે અને અહીં "કન્ફર્મ" અથવા "કન્ફર્મ નથી / મળ્યા નહીં" તરીકે દેખાશે.',
    labCasesBy: '{name} દ્વારા નોંધાવેલ કેસ',
    wardChangeHint: 'દર્દી બીજા વોર્ડમાં રહેતા હોય તો જ વોર્ડ બદલો. કેસ સીધો તે વોર્ડમાં ટ્રાન્સફર થશે.',
    transferNotice: 'આ કેસ {ward} માં ટ્રાન્સફર થશે. તે વોર્ડના સુપરવાઈઝર તેને કન્ફર્મ કરશે. અહીં કેસની સ્થિતિ પસંદ કરવાની જરૂર નથી.',
    transferCase: 'કેસ ટ્રાન્સફર કરો',
    exportPdf: 'PDF ડાઉનલોડ',
    generating: 'બની રહ્યું છે...',
    navContact: 'સંપર્ક વિગત',
    contactSub: 'કોઈ પણ પ્રશ્ન કે મુશ્કેલી હોય તો Admin નો સંપર્ક કરો.',
    contactWho: 'Admin — હેલ્થ બ્રાન્ચ, RMC',
    contactEmail: 'ઈમેલ',
    contactVersion: 'એપ વર્ઝન',
    contactSend: 'ઈમેલ મોકલો',
    contactTips: 'ઈમેલમાં તમારું યુઝર ID, નામ, વોર્ડ અને (કેસ વિશે હોય તો) Case ID લખો. તમારો પિન ક્યારેય ન લખો.',
    loginHint: 'Admin એ આપેલ યુઝર ID વાપરો (સ્ટાફ પોતાનું નામ પણ વાપરી શકે છે).',
    needHelp: 'મદદ જોઈએ છે? Admin નો સંપર્ક કરો:',
    labUserIdOpt: 'યુઝર ID (વૈકલ્પિક)',
    labUserIdHint: 'લોગિન માટે ટૂંકું યુઝર ID (૩-૨૦ અક્ષર કે આંકડા). ખાલી રાખો તો LAB003 જેવું ID આપોઆપ બનશે. લેબનું આખું નામ અલગથી સચવાય છે, લોગિન માટે તે લખવું પડતું નથી.',
    labAgeNote: 'ફક્ત છેલ્લા {days} દિવસની અંદરની રિપોર્ટ / ટેસ્ટ તારીખવાળા કેસ જ નોંધાવી શકાય છે.',
    labDateRequired: 'કૃપા કરીને રિપોર્ટ / ટેસ્ટ તારીખ લખો.',
    labDateTooOld: 'રિપોર્ટ / ટેસ્ટ તારીખ {days} દિવસથી જૂની હોય તેવા કેસ ઉમેરી શકાતા નથી. આ કેસ નોંધાવવો જરૂરી હોય તો Admin નો સંપર્ક કરો.',
    labDateFuture: 'રિપોર્ટ / ટેસ્ટ તારીખ ભવિષ્યની ન હોઈ શકે.',
    sex: 'જાતિ',
    hospital: 'હોસ્પિટલ',
    tabHome: 'હોમ',
    tabNew: 'નવો કેસ',
    tabUnknown: 'અજ્ઞાત',
    tabPending: 'પેન્ડિંગ',
    tabInvest: 'તપાસ',
    tabCompleted: 'પૂર્ણ',
    tabDashboard: 'ડેશબોર્ડ',
    tabReports: 'રિપોર્ટ',
    tabLabs: 'લેબ',
    tabSettings: 'સેટિંગ',
    tabContact: 'સંપર્ક',
    tabMyCases: 'મારા કેસ',
    tabSubmit: 'નોંધાવો',
    tabMore: 'વધુ',
    wardsWord: 'વોર્ડ',
    aboutBody: 'આ સિસ્ટમ રાજકોટ મહાનગરપાલિકાની અર્બન મલેરિયા સ્કીમ માટે વાહકજન્ય રોગો (ડેન્ગ્યુ, મેલેરિયા, ચિકનગુનિયા) ના કેસની નોંધણી, સોંપણી, ઈન્વેસ્ટીગેશન અને દેખરેખનું ડિજિટલ સ્વરૂપ છે. વિભાગો વચ્ચે જવા માટે ટેબનો ઉપયોગ કરો.',
    updateInvestigation: 'ઈન્વેસ્ટીગેશન અપડેટ કરો',
    btnUpdate: 'અપડેટ',
    invLastUpdated: 'છેલ્લે અપડેટ થયું: {when}',
    invLastUpdatedBy: 'છેલ્લે અપડેટ થયું: {when} — {name}',
    nfReason: 'કારણ (દર્દી મળ્યા નહીં)',
    nfr_address: 'અધૂરું સરનામું',
    nfr_wrongMobile: 'મોબાઈલ નંબર ખોટો',
    nfr_noAnswer: 'ફોન ઉપાડ્યો નહીં',
    nfr_switchedOff: 'મોબાઈલ બંધ / પહોંચની બહાર',
    nfr_locked: 'ઘર બંધ / દર્દી સરનામે નથી',
    nfr_shifted: 'દર્દી બીજે રહેવા ગયા - નવું સરનામું ખબર નથી',
    nfr_other: 'અન્ય (નોંધમાં કારણ લખો)',
    nfr_otherShort: 'અન્ય',
    nfReasonRequired: 'દર્દી કેમ મળ્યા નહીં તેનું કારણ પસંદ કરો.',
    nfOtherNeedsRemarks: 'કૃપા કરીને નોંધ (Remarks) માં કારણ લખો.',
    outAddress: 'શહેર બહારનું સરનામું',
    outStay: 'રોકાણનો સમયગાળો',
    outStayPlaceholder: 'દા.ત. ૧૫ નવે. થી ૧૫ ડિસે., અથવા ઓક્ટોબરથી',
    outInfo: 'અન્ય માહિતી',
    outRequired: 'શહેર બહારનું સરનામું અને રોકાણનો સમયગાળો લખો.',
    labReason: 'કારણ',
    wrongClaim: 'ખોટો ક્લેમ',
    wrongClaimTitle: 'ખોટો ક્લેમ?',
    wrongClaimText: 'આ કેસ "અજ્ઞાત કેસો" માં પાછો જશે, જેથી સાચા વોર્ડના સુપરવાઈઝર તેને ક્લેમ કરી શકે. તે તમારા પેન્ડિંગ કેસમાંથી નીકળી જશે.',
    wrongClaimNote: 'કારણ (વૈકલ્પિક)',
    wrongClaimBtn: 'અજ્ઞાત કેસોમાં પાછો મોકલો',
    alertTitle: 'નવો કેસ નોંધાયો',
    alertNewUnknown: 'અજ્ઞાત કેસોમાં {n} નવા કેસ રાહ જુએ છે',
    alertView: 'જુઓ',
    alertsOn: 'એલર્ટ: ચાલુ',
    alertsOff: 'એલર્ટ: બંધ',
    notifyEnable: 'ફોનમાં નોટિફિકેશન બતાવો',
    notifyBlocked: 'ફોન નોટિફિકેશન બ્રાઉઝર સેટિંગમાં બંધ છે',
    emailAlertsOn: 'ઈમેલ એલર્ટ: ચાલુ',
    emailAlertsOff: 'ઈમેલ એલર્ટ: બંધ',
    installApp: 'આ ફોનમાં એપ ઇન્સ્ટોલ કરો',
    installIosHint: 'iPhone: શેર બટન દબાવો, પછી "Add to Home Screen" દબાવો.',
    areaSociety: 'વિસ્તાર / સોસાયટી', areaPlaceholder: 'વિસ્તાર / સોસાયટી શોધો અથવા ઉમેરો',
    areaCreateNew: '{ward} માં નવી સોસાયટી “{name}” ઉમેરો', areaWiseLoad: 'વિસ્તાર પ્રમાણે કેસ (વધુ જોખમી વિસ્તાર)',
    areaNote: 'કન્ફર્મ થયેલ કેસની સંખ્યા પ્રમાણે ક્રમ. કેસ કન્ફર્મ કરતી વખતે વિસ્તાર નોંધાય છે.',
    areaRequired: 'કૃપા કરીને યાદીમાંથી વિસ્તાર / સોસાયટી પસંદ કરો અથવા નવી ઉમેરો.', areaNoData: 'હજી કોઈ વિસ્તારનો ડેટા નથી.'
  }
};
function t(key) {
  return (I18N[STATE.lang] && I18N[STATE.lang][key]) || I18N.en[key] || key;
}

var LANG_STORAGE_KEY = 'rmcScssLang';

/** Walks every element carrying data-i18n / data-i18n-placeholder and updates it to the current language. */
function applyStaticTranslations() {
  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.innerHTML = t(el.getAttribute('data-i18n'));
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
    el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
  });
  document.querySelectorAll('.lang-btn').forEach(function (btn) {
    btn.classList.toggle('active', btn.dataset.lang === STATE.lang);
  });
}

function setLanguage(lang) {
  STATE.lang = lang;
  try { localStorage.setItem(LANG_STORAGE_KEY, lang); } catch (e) { /* ignore */ }
  applyStaticTranslations();
  if (STATE.user) {
    buildNav();
    showPage(STATE.currentPage); // re-render current page so JS-built text (buttons, cards) picks up the new language too
  }
}

var TOKEN_STORAGE_KEY = 'rmc_scss_session_token';
// These take the token (or nothing) as an EXPLICIT argument the caller
// controls - callServer must not silently append STATE.authToken to them.
var EXPLICIT_TOKEN_FUNCTIONS = ['loginWithPin', 'validateSession'];

/* ---------------- Server call helper: talks to the Apps Script server over the internet ---------------- */
// "text/plain" keeps this a simple request, so the browser does not send a pre-flight check (Apps Script cannot answer one).
function callServer(fnName) {
  var args = Array.prototype.slice.call(arguments, 1);
  if (EXPLICIT_TOKEN_FUNCTIONS.indexOf(fnName) === -1) {
    args = args.concat([STATE.authToken]);
  }
  var ctl = (typeof AbortController !== 'undefined') ? new AbortController() : null;
  var timer = ctl ? setTimeout(function () { ctl.abort(); }, 90000) : null;
  return fetch(window.RMC_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({ fn: fnName, args: args }),
    signal: ctl ? ctl.signal : undefined
  }).then(function (resp) {
    if (!resp.ok) throw new Error('The server returned an error (HTTP ' + resp.status + '). Please try again.');
    return resp.json();
  }).then(function (data) {
    if (timer) clearTimeout(timer);
    if (!data || data.ok !== true) throw new Error((data && data.error) || 'Unexpected response from the server.');
    return data.result;
  }).catch(function (err) {
    if (timer) clearTimeout(timer);
    var msg = (err && err.message) ? err.message : String(err);
    if (err && err.name === 'AbortError') msg = 'The server is taking too long to respond. Please try again.';
    else if (/Failed to fetch|NetworkError|Load failed|network/i.test(msg)) msg = 'No internet connection, or the server cannot be reached. Please check your network and try again.';
    var wrapped = new Error(msg);
    wrapped.original = err;
    throw wrapped;
  });
}

/* ---------------- Loading / Toast ---------------- */
function showLoader(msg) {
  document.getElementById('loader-msg').textContent = msg || 'Loading...';
  document.getElementById('global-loader').classList.add('active');
}
function hideLoader() {
  document.getElementById('global-loader').classList.remove('active');
}
function toast(type, msg) {
  var c = document.getElementById('toast-container');
  var t = document.createElement('div');
  t.className = 'toast ' + type;
  t.textContent = msg;
  c.appendChild(t);
  setTimeout(function () { t.remove(); }, (type === 'error' || type === 'info') ? 20000 : 4200);
}
function errMsg(err) {
  return (err && err.message) ? err.message : String(err);
}

/* ---------------- Global safety net ----------------
   Catches ANY uncaught error/rejection anywhere on the page (not just
   inside our own .catch() blocks) and surfaces exact file/line/column
   in the toast, so failures are diagnosable without opening DevTools. */
window.addEventListener('error', function (e) {
  toast('error', '[Uncaught] ' + e.message + ' @ ' + (e.filename || '?').split('/').pop() + ':' + e.lineno + ':' + e.colno);
});
window.addEventListener('unhandledrejection', function (e) {
  var r = e.reason;
  var msg = (r && r.message) ? r.message : String(r);
  var stackLine = (r && r.stack) ? r.stack.split('\n')[1] : '';
  toast('error', '[Unhandled] ' + msg + (stackLine ? ' | ' + stackLine.trim() : ''));
});

/* ---------------- Modals ---------------- */
function openModal(id) { document.getElementById(id).classList.add('active'); }
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
document.addEventListener('click', function (e) {
  if (e.target.matches('[data-close]')) closeModal(e.target.getAttribute('data-close'));
  if (e.target.classList.contains('modal-overlay')) e.target.classList.remove('active');
});

/* ---------------- Init / Login ---------------- */
window.addEventListener('DOMContentLoaded', function () {
  try {
    var savedLang = localStorage.getItem(LANG_STORAGE_KEY);
    if (savedLang && I18N[savedLang]) STATE.lang = savedLang;
  } catch (e) { /* ignore */ }
  applyStaticTranslations();

  var savedToken = null;
  try { savedToken = localStorage.getItem(TOKEN_STORAGE_KEY); } catch (e) { /* localStorage unavailable - just show login */ }

  if (savedToken) {
    showLoader('Resuming your session...');
    STATE.authToken = savedToken;
    fetchBootData_().then(function () {
      hideLoader();
      document.getElementById('login-screen').style.display = 'none';
      bootShell();
    }).catch(function (err) {
      // Expired/invalid token - fall back to a normal login, not an error screen.
      // (A mere network problem keeps the saved session, so you are signed straight back in next time.)
      var msg = errMsg(err);
      if (/session has expired/i.test(msg)) clearSavedToken();
      hideLoader();
      showLoginScreen();
      if (!/session has expired/i.test(msg)) document.getElementById('login-error').textContent = msg;
    });
  } else {
    showLoginScreen();
  }
});

function clearSavedToken() {
  STATE.authToken = null;
  try { localStorage.removeItem(TOKEN_STORAGE_KEY); } catch (e) { /* ignore */ }
}

function showLoginScreen() {
  document.getElementById('login-screen').style.display = 'block';
  document.getElementById('shell').style.display = 'none';
  document.getElementById('auth-error').style.display = 'none';
  document.getElementById('login-userId').value = '';
  document.getElementById('login-pin').value = '';
}

document.getElementById('login-submit').addEventListener('click', doLogin);
document.getElementById('login-pin').addEventListener('keydown', function (e) { if (e.key === 'Enter') doLogin(); });
document.getElementById('login-userId').addEventListener('keydown', function (e) { if (e.key === 'Enter') document.getElementById('login-pin').focus(); });

function doLogin() {
  var userId = document.getElementById('login-userId').value;
  var pin = document.getElementById('login-pin').value;
  var errorEl = document.getElementById('login-error');
  errorEl.textContent = '';
  if (!userId || !pin) { errorEl.textContent = 'Please enter your name and PIN.'; return; }

  showLoader('Logging in...');
  callServer('loginWithPin', userId, pin).then(function (res) {
    STATE.authToken = res.token;
    STATE.user = res.user;
    try { localStorage.setItem(TOKEN_STORAGE_KEY, res.token); } catch (e) { /* ignore */ }
    return loadMasterDataAndBoot();
  }).catch(function (err) {
    hideLoader();
    errorEl.textContent = errMsg(err);
    document.getElementById('login-pin').value = '';
  });
}

/** One request fetches everything needed after login (it used to be seven separate ones). */
function fetchBootData_() {
  return callServer('getBootData').then(function (d) {
    if (d.user) STATE.user = d.user;
    STATE.wards = d.wards || [];
    STATE.diseases = d.diseases || [];
    STATE.healthCentres = d.healthCentres || [];
    STATE.hospitals = d.hospitals || [];
    var cfg = d.config || {};
    STATE.pendingAge = cfg.pendingAge || { YELLOW_AFTER_DAYS: 1, RED_AFTER_DAYS: 3 };
    STATE.testTypes = cfg.testTypes || { DENGUE: [], MALARIA: [], GENERIC: [] };
    STATE.rejectedTestTypes = cfg.rejectedTestTypes || [];
    STATE.labMaxCaseAgeDays = (cfg.labMaxCaseAgeDays !== undefined) ? cfg.labMaxCaseAgeDays : 3;
    STATE.prefetchedStats = d.stats || null;     // the Home page uses these once, instead of asking again
    STATE.prefetchedAlerts = d.alerts || null;   // the alert badges start from these, instead of asking again
  });
}
function loadMasterDataAndBoot() {
  return fetchBootData_().then(function () {
    hideLoader();
    document.getElementById('login-screen').style.display = 'none';
    bootShell();
  }).catch(function (err) {
    hideLoader();
    document.getElementById('auth-error-msg').textContent = errMsg(err);
    document.getElementById('auth-error').style.display = 'block';
  });
}

/* ---------------- Shell bootstrap ---------------- */
function bootShell() {
  document.getElementById('shell').style.display = 'block';
  var buildTag = document.getElementById('build-tag');
  if (buildTag) buildTag.textContent = '(' + APP_BUILD + ')';

  var u = STATE.user;
  var wardDisplay = wardSummary_(u) ? ('• ' + wardSummary_(u)) : '';
  document.getElementById('hdr-username').textContent = u.name;
  document.getElementById('hdr-role').textContent = u.role;
  document.getElementById('hdr-ward').textContent = wardDisplay;
  document.getElementById('hdr-avatar').textContent = (u.name || '?').charAt(0).toUpperCase();
  document.getElementById('home-username').textContent = u.name;
  document.getElementById('home-role').textContent = u.role;
  document.getElementById('home-ward').textContent = wardDisplay;

  buildNav();
  populateMasterDropdowns();
  showPage(u.role === 'Hospital/Lab' ? 'labcases' : 'home');
  startAlerts_();
}
document.getElementById('btn-logout').addEventListener('click', function () {
  callServer('logout').catch(function () { /* best-effort; log out client-side regardless */ });
  clearSavedToken();
  location.reload();
});
document.getElementById('btn-changepin').addEventListener('click', function () {
  document.getElementById('cp-currentPin').value = '';
  document.getElementById('cp-newPin').value = '';
  document.getElementById('cp-confirmPin').value = '';
  openModal('modal-changepin');
});
document.getElementById('cp-save').addEventListener('click', function () {
  var currentPin = val('cp-currentPin');
  var newPin = val('cp-newPin');
  var confirmPin = val('cp-confirmPin');
  if (!currentPin || !newPin || !confirmPin) { toast('error', 'Please fill in all three fields.'); return; }
  if (newPin !== confirmPin) { toast('error', 'New PIN and confirmation do not match.'); return; }
  showLoader('Saving...');
  callServer('changeOwnPin', currentPin, newPin).then(function (res) {
    hideLoader(); closeModal('modal-changepin'); toast('success', res.message);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});

/* ---------------- Navigation ---------------- */
// Kept in sync with CONFIG.WARD_ROLES on the server (Auth.gs) - any role
// listed here is treated as "covers one or more wards" everywhere on the
// client (User Master ward picker, claim dropdown, etc). Add a role name
// here (and to CONFIG.WARD_ROLES server-side) to extend this to new roles
// later without touching any other logic.
var WARD_ROLES_CLIENT = ['Malaria Inspector', 'Supervisor'];

var NAV_ITEMS = {
  Admin: [
    ['home', 'navHome'], ['newcase', 'navNewCase'], ['unknown', 'navUnknown'],
    ['pending', 'navCases'], ['myinvestigation', 'navMyInvPending'],
    ['completed', 'navCompleted'], ['dashboard', 'navDashboard'],
    ['reports', 'navReports'], ['labs', 'navLabs'], ['settings', 'navSettings'], ['contact', 'navContact']
  ],
  'Hospital/Lab': [
    ['labcases', 'navLabCases'], ['labnew', 'navLabNew'], ['contact', 'navContact']
  ],
  'Malaria Inspector': [
    ['home', 'navHome'], ['unknown', 'navUnknown'], ['pending', 'navMyPending'],
    ['myinvestigation', 'navMyInvPending'], ['completed', 'navCompleted'], ['dashboard', 'navDashboard'], ['labs', 'navLabs'], ['contact', 'navContact']
  ],
  Supervisor: [
    ['home', 'navHome'], ['unknown', 'navUnknown'], ['pending', 'navMyPending'],
    ['myinvestigation', 'navMyInvPending'], ['completed', 'navCompleted'], ['dashboard', 'navDashboard'], ['labs', 'navLabs'], ['contact', 'navContact']
  ]
};

function buildNav() {
  var items = NAV_ITEMS[STATE.user.role] || NAV_ITEMS.Supervisor;
  var nav = document.getElementById('mainnav');
  nav.innerHTML = '';
  items.forEach(function (item) {
    var btn = document.createElement('button');
    btn.textContent = t(item[1]);
    btn.dataset.page = item[0];
    btn.onclick = function () { showPage(item[0]); };
    nav.appendChild(btn);
  });
  document.getElementById('pending-title').textContent = (STATE.user.role === 'Admin') ? t('navCases') : t('navMyPending');
  document.getElementById('pending-sub').textContent = (STATE.user.role === 'Admin') ? 'Ward-wise pending overview and case list' : 'Claimed cases awaiting Confirm Case';
  buildBottomNav_(items);
  renderAlertBadges_();
  refreshAlertMenu_();
}

function showPage(pageId) {
  STATE.currentPage = pageId;
  document.querySelectorAll('.page').forEach(function (p) { p.classList.remove('active'); });
  document.querySelectorAll('#mainnav button').forEach(function (b) { b.classList.remove('active'); });
  var target = document.getElementById('page-' + pageId);
  if (!target) return;
  target.classList.add('active');
  var navBtn = document.querySelector('#mainnav button[data-page="' + pageId + '"]');
  if (navBtn) navBtn.classList.add('active');
  syncBottomNav_(pageId);

  var loaders = {
    home: loadHome, newcase: null, unknown: loadUnknownCases, pending: loadPendingCases,
    myinvestigation: loadMyInvestigationCases,
    completed: loadCompletedCases, dashboard: loadDashboard, reports: loadReportFilters,
    settings: function () { showSettingsSubpage(SETTINGS_CURRENT_TAB); },
    labs: loadLabs, labcases: loadLabCases, contact: loadContact, labnew: setupLabNew
  };
  if (loaders[pageId]) loaders[pageId]();
}

/* ---------------- Settings (User / Ward / Disease / Health Centre Master sub-tabs) ---------------- */
var SETTINGS_LOADERS = { users: loadUsers, wards: loadWards, diseases: loadDiseases, healthcentres: loadHealthCentres, hospitals: loadHospitals, areas: loadAreas };
var SETTINGS_CURRENT_TAB = 'users';
function showSettingsSubpage(tab) {
  SETTINGS_CURRENT_TAB = tab;
  Object.keys(SETTINGS_LOADERS).forEach(function (key) {
    document.getElementById('settings-' + key).style.display = (key === tab) ? 'block' : 'none';
  });
  document.querySelectorAll('#settings-subnav button').forEach(function (btn) {
    var active = btn.dataset.settingsTab === tab;
    btn.classList.toggle('btn-primary', active);
    btn.classList.toggle('btn-secondary', !active);
  });
  if (SETTINGS_LOADERS[tab]) SETTINGS_LOADERS[tab]();
}
document.getElementById('settings-subnav').addEventListener('click', function (e) {
  var btn = e.target.closest('button[data-settings-tab]');
  if (btn) showSettingsSubpage(btn.dataset.settingsTab);
});

/* ---------------- Master dropdown population ---------------- */
function populateMasterDropdowns() {
  var wardOptions = STATE.wards.filter(function (w) { return String(w.Active).toUpperCase() === 'TRUE'; })
    .map(function (w) { return '<option value="' + esc(w.Ward_Name) + '">' + esc(w.Ward_Name) + '</option>'; }).join('');
  var diseaseOptions = '<option value="">Select</option>' + STATE.diseases.filter(function (d) { return String(d.Active).toUpperCase() === 'TRUE'; })
    .map(function (d) { return '<option value="' + esc(d.Disease_Name) + '">' + esc(d.Disease_Name) + '</option>'; }).join('');
  var hcOptions = '<option value="">Select</option>' + STATE.healthCentres.filter(function (h) { return String(h.Active).toUpperCase() === 'TRUE'; })
    .map(function (h) { return '<option value="' + esc(h.HealthCentre_Name) + '">' + esc(h.HealthCentre_Name) + '</option>'; }).join('');

  setHtml('nc-ward', '<option value="">Unknown / Not yet determined</option>' + wardOptions);
  setHtml('nc-disease', diseaseOptions);
  setHtml('lc-disease', diseaseOptions);
  setHtml('nc-healthCentre', healthCentreOptionsForWard(''));
  setHtml('claim-ward', wardOptions);
  setHtml('cc-healthCentre', healthCentreOptionsForWard(''));
  setHtml('hc-ward', wardOptions);
  setHtml('ec-ward', '<option value="">Unknown / Not yet determined</option>' + wardOptions);
  setHtml('ec-disease', diseaseOptions);
  setHtml('ec-healthCentre', healthCentreOptionsForWard(''));
  setHtml('rpt-disease', '<option value="">All</option>' + diseaseOptions.replace('<option value="">Select</option>', ''));
  setHtml('rpt-ward', '<option value="">All</option>' + wardOptions);
  setHtml('rpt-healthCentre', '<option value="">All</option>' + hcOptions.replace('<option value="">Select</option>', ''));

  // Shared hospital datalist for the "type to search or select" hospital fields
  setHtml('hospital-datalist', STATE.hospitals.filter(function (h) { return String(h.Active).toUpperCase() === 'TRUE'; })
    .map(function (h) { return '<option value="' + esc(h.Hospital_Name) + '">'; }).join(''));

  // Ward Master checkbox list used by the Malaria Inspector "zone" picker on the User form
  var activeWardNames = STATE.wards.filter(function (w) { return String(w.Active).toUpperCase() === 'TRUE'; }).map(function (w) { return w.Ward_Name; });
  setHtml('usr-ward-checkboxes', activeWardNames.map(function (w) {
    return '<label style="display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:normal;">' +
      '<input type="checkbox" class="usr-ward-cb" value="' + esc(w) + '"> ' + esc(w) + '</label>';
  }).join(''));

  // Ward-role users only claim into a ward they're actually responsible for.
  // Malaria Inspectors may cover several wards (their zone); Supervisors cover just one.
  if (STATE.user.role !== 'Admin') {
    var myWards = STATE.wards.filter(function (w) {
      return (STATE.user.wards || []).indexOf(String(w.Ward_Name).toLowerCase()) !== -1;
    });
    setHtml('claim-ward', myWards.map(function (w) {
      return '<option value="' + esc(w.Ward_Name) + '">' + esc(w.Ward_Name) + '</option>';
    }).join('') || ('<option value="' + esc(STATE.user.ward) + '">' + esc(STATE.user.ward) + '</option>'));
  }
}

/**
 * Health Centre options narrowed to a specific ward (e.g. a Ward-04
 * Supervisor only needs to see Ward-04's health centres, not all of
 * them). Falls back to the full active list if a ward is given but has
 * no health centres on record yet, so nobody ever hits a dead end.
 */
function healthCentreOptionsForWard(wardName) {
  var active = STATE.healthCentres.filter(function (h) { return String(h.Active).toUpperCase() === 'TRUE'; });
  var list = active;
  if (wardName) {
    var filtered = active.filter(function (h) { return String(h.Ward).trim().toLowerCase() === String(wardName).trim().toLowerCase(); });
    if (filtered.length) list = filtered;
  }
  return '<option value="">' + (wardName ? 'Select' : 'Select ward first, or choose any') + '</option>' +
    list.map(function (h) { return '<option value="' + esc(h.HealthCentre_Name) + '">' + esc(h.HealthCentre_Name) + '</option>'; }).join('');
}
/**
 * Test-type options for a given disease name (Dengue/Malaria get their
 * specific lab tests; anything else falls back to a generic list).
 * Matches case-insensitively so it still works if a disease name has
 * different casing/spacing.
 */
function testTypeOptionsForDisease(diseaseName) {
  if (!diseaseName) return '<option value="">Select Disease first</option>';
  var upper = String(diseaseName).toUpperCase();
  var list = STATE.testTypes.GENERIC || [];
  if (upper.indexOf('DENGUE') !== -1) list = STATE.testTypes.DENGUE || list;
  else if (upper.indexOf('MALARIA') !== -1) list = STATE.testTypes.MALARIA || list;
  return '<option value="">Select</option>' + list.map(function (t) { return '<option value="' + esc(t) + '">' + esc(t) + '</option>'; }).join('');
}
/** Returns the rejection reason string if this disease+testType is not accepted, or null if it's fine. Mirrors the server-side rule for immediate feedback. */
function rejectedTestTypeReason(diseaseName, testType) {
  if (!diseaseName || !testType) return null;
  var upper = String(diseaseName).toUpperCase();
  var match = STATE.rejectedTestTypes.find(function (rule) {
    return upper.indexOf(rule.diseaseMatch) !== -1 && String(testType).trim().toLowerCase() === rule.testType.toLowerCase();
  });
  return match ? match.reason : null;
}
document.getElementById('nc-disease').addEventListener('change', function () {
  setHtml('nc-testType', testTypeOptionsForDisease(this.value));
});
document.getElementById('ec-disease').addEventListener('change', function () {
  setHtml('ec-testType', testTypeOptionsForDisease(this.value));
});
document.getElementById('nc-ward').addEventListener('change', function () {
  setHtml('nc-healthCentre', healthCentreOptionsForWard(this.value));
});
document.getElementById('ec-ward').addEventListener('change', function () {
  setHtml('ec-healthCentre', healthCentreOptionsForWard(this.value));
});
document.getElementById('rpt-ward').addEventListener('change', function () {
  var opts = healthCentreOptionsForWard(this.value).replace(/^<option value="">[^<]*<\/option>/, '<option value="">All</option>');
  setHtml('rpt-healthCentre', opts);
});

function setHtml(id, html) { var el = document.getElementById(id); if (el) el.innerHTML = html; }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function fmtDate(v) {
  if (!v) return '';
  var s = String(v);
  if (s.indexOf('T') > -1) return s.substring(0, 10);
  return s.substring(0, 10);
}

/* ============================================================
   HOME
   ============================================================ */
function renderHomeCards_(stats) {
  var cards = [
    { label: t('homeUnknown'), value: stats.unknownCases, cls: 'orange', page: 'unknown' },
    { label: t('homeMyPending'), value: stats.pendingCase, cls: 'red', page: 'pending' },
    { label: t('homeMyInvPending'), value: stats.confirmCase, cls: '', page: 'myinvestigation' }
  ];
  document.getElementById('home-cards').innerHTML = cards.map(cardHtml).join('');
}
function loadHome() {
  var pre = STATE.prefetchedStats;            // delivered with the start-up request: show instantly
  STATE.prefetchedStats = null;
  if (pre) { renderHomeCards_(pre); return; }
  showLoader('Loading dashboard...');
  callServer('getDashboardStats', {}).then(function (stats) {
    hideLoader();
    renderHomeCards_(stats);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function cardHtml(c) {
  var clickable = c.page ? ' style="cursor:pointer;" onclick="showPage(\'' + c.page + '\')" title="View ' + esc(c.label) + '"' : '';
  return '<div class="stat-card ' + (c.cls || '') + '"' + clickable + '><div class="value">' + c.value + '</div><div class="label">' + c.label + '</div></div>';
}

/* ============================================================
   NEW CASE
   ============================================================ */
document.getElementById('form-newcase').addEventListener('submit', function (e) {
  e.preventDefault();
  var data = {
    reportingDate: val('nc-reportingDate'), patientName: val('nc-patientName'), age: val('nc-age'),
    gender: val('nc-gender'), disease: val('nc-disease'), mobile: val('nc-mobile'), address: val('nc-address'),
    ward: val('nc-ward'), healthCentre: val('nc-healthCentre'), hospitalLab: val('nc-hospitalLab'),
    reportDate: val('nc-reportDate'), testType: val('nc-testType'), caseSource: val('nc-caseSource'),
    remarks: val('nc-remarks')
  };
  var rejection = rejectedTestTypeReason(data.disease, data.testType);
  if (rejection) { toast('error', rejection); return; }
  showLoader('Saving case...');
  callServer('saveNewCase', data).then(function (res) {
    hideLoader();
    toast('success', res.message + ' (' + res.caseId + ')');
    document.getElementById('form-newcase').reset();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function val(id) { return document.getElementById(id).value; }

/* ============================================================
   UNKNOWN CASES
   ============================================================ */
var UNKNOWN_CACHE = [];
function loadUnknownCases() {
  showLoader('Loading unknown cases...');
  callServer('getUnknownCases').then(function (rows) {
    hideLoader();
    UNKNOWN_CACHE = rows;
    renderUnknownTable(rows);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderUnknownTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('unknown-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="11">No unknown cases.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (r) {
    var action = (STATE.user.role === 'Admin')
      ? '<button class="btn-icon" onclick="openEditCaseModal(\'' + r.Case_ID + '\')">' + t('btnEdit') + '</button>'
      : '<button class="btn btn-sm btn-primary" onclick="openClaimModal(\'' + r.Case_ID + '\')">' + t('btnClaim') + '</button>';
    return '<tr>' +
      '<td>' + esc(r.Case_ID) + '</td>' +
      '<td>' + esc(r.Patient_Name) + '</td>' +
      '<td>' + esc(r.Age) + '</td>' +
      '<td>' + esc(r.Gender) + '</td>' +
      '<td>' + esc(r.Disease) + '</td>' +
      '<td>' + esc(r.Mobile) + '</td>' +
      '<td>' + esc(r.Address) + '</td>' +
      '<td>' + esc(r.Hospital_Lab) + '</td>' +
      '<td><span class="pill pill-unknown">Unknown</span></td>' +
      '<td>' + fmtDate(r.Reporting_Date) + '</td>' +
      '<td>' + action + '</td>' +
      '</tr>';
  }).join('');
}
document.getElementById('unknown-search').addEventListener('input', function (e) {
  var q = e.target.value.toLowerCase();
  renderUnknownTable(UNKNOWN_CACHE.filter(function (r) {
    return (r.Case_ID + r.Patient_Name + r.Mobile + r.Disease).toLowerCase().indexOf(q) > -1;
  }));
});

var CLAIM_CASE_ID = null;
function openClaimModal(caseId) {
  var c = UNKNOWN_CACHE.find(function (r) { return r.Case_ID === caseId; });
  if (!c) return;
  CLAIM_CASE_ID = caseId;
  document.getElementById('claim-case-info').innerHTML =
    infoRow('Case ID', c.Case_ID) + infoRow('Patient', c.Patient_Name) + infoRow('Disease', c.Disease) + infoRow('Mobile', c.Mobile) + infoRow('Address', c.Address);
  openModal('modal-claim');
}
document.getElementById('claim-confirm').addEventListener('click', function () {
  var ward = val('claim-ward');
  if (!ward) { toast('error', 'Please select a ward.'); return; }
  showLoader('Claiming case...');
  callServer('claimCase', CLAIM_CASE_ID, ward).then(function (res) {
    hideLoader(); closeModal('modal-claim'); toast('success', res.message);
    loadUnknownCases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function infoRow(label, value) { return '<div class="row"><span>' + esc(label) + '</span><span>' + esc(value) + '</span></div>'; }

/* Admin: edit a case's details from Unknown Cases (fix data-entry mistakes, or assign a ward directly). */
function openEditCaseModal(caseId) {
  showLoader('Loading case...');
  callServer('getCaseById', caseId).then(function (c) {
    hideLoader();
    document.getElementById('ec-caseId').value = c.Case_ID;
    document.getElementById('ec-caseIdDisplay').value = c.Case_ID;
    document.getElementById('ec-reportingDate').value = fmtDate(c.Reporting_Date);
    document.getElementById('ec-patientName').value = c.Patient_Name || '';
    document.getElementById('ec-age').value = c.Age || '';
    document.getElementById('ec-gender').value = c.Gender || '';
    document.getElementById('ec-disease').value = c.Disease || '';
    document.getElementById('ec-mobile').value = c.Mobile || '';
    document.getElementById('ec-address').value = c.Address || '';
    document.getElementById('ec-ward').value = c.Ward || '';
    setHtml('ec-healthCentre', healthCentreOptionsForWard(c.Ward));
    document.getElementById('ec-healthCentre').value = c.Health_Centre || '';
    document.getElementById('ec-hospitalLab').value = c.Hospital_Lab || '';
    document.getElementById('ec-reportDate').value = fmtDate(c.Report_Date);
    setHtml('ec-testType', testTypeOptionsForDisease(c.Disease));
    document.getElementById('ec-testType').value = c.Test_Type || '';
    document.getElementById('ec-caseSource').value = c.Reporting_Source || '';
    document.getElementById('ec-remarks').value = c.Remarks || '';
    openModal('modal-editcase');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('ec-save').addEventListener('click', function () {
  var data = {
    reportingDate: val('ec-reportingDate'), patientName: val('ec-patientName'), age: val('ec-age'),
    gender: val('ec-gender'), disease: val('ec-disease'), mobile: val('ec-mobile'), address: val('ec-address'),
    ward: val('ec-ward'), healthCentre: val('ec-healthCentre'), hospitalLab: val('ec-hospitalLab'),
    reportDate: val('ec-reportDate'), testType: val('ec-testType'), caseSource: val('ec-caseSource'),
    remarks: val('ec-remarks')
  };
  if (!data.patientName || !data.age || !data.gender || !data.disease || !data.mobile || !data.address || !data.reportingDate) {
    toast('error', 'Please fill all required fields.'); return;
  }
  var rejection = rejectedTestTypeReason(data.disease, data.testType);
  if (rejection) { toast('error', rejection); return; }
  showLoader('Saving changes...');
  callServer('updateCase', val('ec-caseId'), data).then(function (res) {
    hideLoader(); closeModal('modal-editcase'); toast('success', res.message);
    loadUnknownCases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function callLink(mobile) {
  if (!mobile) return '';
  return '<a class="btn-icon" href="tel:' + esc(mobile) + '" title="' + t('btnCall') + ' ' + esc(mobile) + '">\uD83D\uDCDE ' + t('btnCall') + '</a>';
}

/* ============================================================
   MY PENDING CASE (step 1: claimed, awaiting Confirm Case) / ALL CASES (Admin)
   ============================================================ */
var PENDING_CACHE = [];
function loadPendingCases() {
  showLoader('Loading cases...');
  var showSummary = STATE.user.role === 'Admin' || (STATE.user.wards && STATE.user.wards.length > 1);
  document.getElementById('pending-ward-summary-panel').style.display = showSummary ? 'block' : 'none';

  var work = showSummary
    ? Promise.all([callServer('getPendingConfirmWardSummary'), callServer('getPendingConfirmCases')])
    : callServer('getPendingConfirmCases').then(function (rows) { return [null, rows]; });

  work.then(function (results) {
    hideLoader();
    if (showSummary) renderWardCountSummary('pending-ward-summary', results[0], 'Awaiting Confirm Case');
    PENDING_CACHE = results[1];
    var diseaseFilter = document.getElementById('pending-disease-filter');
    diseaseFilter.innerHTML = '<option value="">All Diseases</option>' + STATE.diseases.map(function (d) {
      return '<option value="' + esc(d.Disease_Name) + '">' + esc(d.Disease_Name) + '</option>';
    }).join('');
    renderPendingTable(PENDING_CACHE);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderWardCountSummary(containerId, summary, countLabel) {
  summary = summary || [];
  var container = document.getElementById(containerId);
  if (!summary.length) { container.innerHTML = '<table><tbody><tr class="empty-row"><td>No cases right now.</td></tr></tbody></table>'; return; }
  var rows = summary.map(function (s) {
    return '<tr><td>' + esc(s.ward) + '</td><td><strong>' + s.count + '</strong></td></tr>';
  }).join('');
  container.innerHTML = '<table><thead><tr><th>Ward</th><th>' + esc(countLabel) + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
}
function renderPendingTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('pending-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="11">No cases found.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (r) {
    var actions = [];
    if (STATE.user.role !== 'Admin') {
      actions.push('<button class="btn btn-sm btn-primary" onclick="openConfirmCaseModal(\'' + r.Case_ID + '\')">' + t('btnConfirmCase') + '</button>');
    }
    actions.push(callLink(r.Mobile));
    if (STATE.user.role !== 'Admin') {
      actions.push('<button class="btn btn-sm btn-wrongclaim" onclick="openWrongClaimModal(\'' + r.Case_ID + '\')">' + esc(t('wrongClaim')) + '</button>');
    }
    return '<tr>' +
      '<td>' + esc(r.Case_ID) + '</td>' +
      '<td>' + esc(r.Patient_Name) + '</td>' +
      '<td>' + esc(r.Age) + '</td>' +
      '<td>' + esc(r.Disease) + '</td>' +
      '<td>' + esc(r.Mobile) + '</td>' +
      '<td>' + esc(r.Address) + '</td>' +
      '<td>' + esc(r.Ward) + '</td>' +
      '<td>' + fmtDate(r.Reporting_Date) + '</td>' +
      '<td>' + agePill(r.Updated_At) + '</td>' +
      '<td>' + statusPill(r.Case_Status) + '</td>' +
      '<td>' + actions.join(' ') + '</td>' +
      '</tr>';
  }).join('');
}
function statusPill(status) {
  var cls = 'pill-neutral';
  if (status === 'NEW') cls = 'pill-new';
  else if (['Patient Not Found', 'Out Of City', 'Wrong Number', 'Duplicate Case'].indexOf(status) > -1) cls = 'pill-confirmed';
  else if (status === 'Case Confirmed') cls = 'pill-completed';
  return '<span class="pill ' + cls + '">' + esc(status) + '</span>';
}
/** Days-pending indicator: green = fresh, yellow = a couple of days, red = aging - based on when the case entered its current stage (Updated_At). */
function daysSince(dateStr) {
  if (!dateStr) return 0;
  var d = new Date(String(dateStr).replace(' ', 'T'));
  if (isNaN(d.getTime())) return 0;
  return Math.max(0, Math.floor((Date.now() - d.getTime()) / 86400000));
}
function agePill(dateStr) {
  var days = daysSince(dateStr);
  var yellowAt = STATE.pendingAge.YELLOW_AFTER_DAYS, redAt = STATE.pendingAge.RED_AFTER_DAYS;
  var cls = days >= redAt ? 'pill-red' : (days >= yellowAt ? 'pill-yellow' : 'pill-green');
  return '<span class="pill ' + cls + '" title="' + days + ' day(s) since claimed/confirmed">' + days + 'd</span>';
}
function applyPendingFilters() {
  var q = document.getElementById('pending-search').value.toLowerCase();
  var d = document.getElementById('pending-disease-filter').value;
  var rows = PENDING_CACHE.filter(function (r) {
    var matchQ = (r.Case_ID + r.Patient_Name + r.Mobile).toLowerCase().indexOf(q) > -1;
    var matchD = !d || r.Disease === d;
    return matchQ && matchD;
  });
  renderPendingTable(rows);
}
document.getElementById('pending-search').addEventListener('input', applyPendingFilters);
document.getElementById('pending-disease-filter').addEventListener('change', applyPendingFilters);

/* ============================================================
   MY INVESTIGATION PENDING CASE (step 2: confirmed, awaiting field form)
   ============================================================ */
var MYINV_CACHE = [];
function loadMyInvestigationCases() {
  showLoader('Loading cases...');
  var showSummary = STATE.user.role === 'Admin' || (STATE.user.wards && STATE.user.wards.length > 1);
  document.getElementById('myinv-ward-summary-panel').style.display = showSummary ? 'block' : 'none';

  var work = showSummary
    ? Promise.all([callServer('getPendingInvestigationWardSummary'), callServer('getPendingInvestigationCases')])
    : callServer('getPendingInvestigationCases').then(function (rows) { return [null, rows]; });

  work.then(function (results) {
    hideLoader();
    if (showSummary) renderWardCountSummary('myinv-ward-summary', results[0], 'Awaiting Investigation');
    MYINV_CACHE = results[1];
    var diseaseFilter = document.getElementById('myinv-disease-filter');
    diseaseFilter.innerHTML = '<option value="">All Diseases</option>' + STATE.diseases.map(function (d) {
      return '<option value="' + esc(d.Disease_Name) + '">' + esc(d.Disease_Name) + '</option>';
    }).join('');
    renderMyInvestigationTable(MYINV_CACHE);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderMyInvestigationTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('myinv-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="12">No cases awaiting investigation.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (r) {
    var actions = [];
    if (STATE.user.role !== 'Admin') {
      actions.push('<button class="btn btn-sm btn-primary" onclick="startInvestigationUi(\'' + r.Case_ID + '\')">' + t('btnInvestigate') + '</button>');
    }
    return '<tr>' +
      '<td>' + esc(r.Case_ID) + '</td>' +
      '<td>' + esc(r.Patient_Name) + '</td>' +
      '<td>' + esc(r.Age) + '</td>' +
      '<td>' + esc(r.Disease) + '</td>' +
      '<td>' + esc(r.Mobile) + '</td>' +
      '<td>' + esc(r.Address) + '</td>' +
      '<td>' + esc(r.Ward) + '</td>' +
      '<td>' + esc(r.Health_Centre) + '</td>' +
      '<td>' + fmtDate(r.Reporting_Date) + '</td>' +
      '<td>' + agePill(r.Updated_At) + '</td>' +
      '<td>' + statusPill(r.Case_Status) + '</td>' +
      '<td>' + actions.join(' ') + '</td>' +
      '</tr>';
  }).join('');
}
function applyMyInvFilters() {
  var q = document.getElementById('myinv-search').value.toLowerCase();
  var d = document.getElementById('myinv-disease-filter').value;
  var rows = MYINV_CACHE.filter(function (r) {
    var matchQ = (r.Case_ID + r.Patient_Name + r.Mobile).toLowerCase().indexOf(q) > -1;
    var matchD = !d || r.Disease === d;
    return matchQ && matchD;
  });
  renderMyInvestigationTable(rows);
}
document.getElementById('myinv-search').addEventListener('input', applyMyInvFilters);
document.getElementById('myinv-disease-filter').addEventListener('change', applyMyInvFilters);

/* ============================================================
   COMPLETED CASES
   ============================================================ */
var COMPLETED_CACHE = [];
function loadCompletedCases() {
  showLoader('Loading completed cases...');
  callServer('getCompletedCases').then(function (rows) {
    hideLoader();
    COMPLETED_CACHE = rows;
    var diseaseFilter = document.getElementById('completed-disease-filter');
    diseaseFilter.innerHTML = '<option value="">All Diseases</option>' + STATE.diseases.map(function (d) {
      return '<option value="' + esc(d.Disease_Name) + '">' + esc(d.Disease_Name) + '</option>';
    }).join('');
    renderCompletedTable(rows);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderCompletedTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('completed-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="9">No completed cases.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (r) {
    return '<tr>' +
      '<td>' + esc(r.Case_ID) + '</td><td>' + esc(r.Patient_Name) + '</td><td>' + esc(r.Disease) + '</td>' +
      '<td>' + esc(r.Ward) + '</td><td>' + esc(r.Address) + '</td><td>' + esc(r.Health_Centre) + '</td>' +
      '<td>' + statusPill(r.Case_Status) + closureNoteHtml_(r) + '</td><td>' + fmtDate(r.Updated_At) + '</td>' +
      '<td><button class="btn-icon" onclick="downloadInvestigationPdf(\'' + r.Case_ID + '\', this)">\uD83D\uDCC4 PDF</button>' + updateButtonHtml_(r) + '</td></tr>';
  }).join('');
}
function downloadInvestigationPdf(caseId, btn) {
  var originalText = btn.textContent;
  btn.textContent = 'Generating...';
  btn.disabled = true;
  callServer('generateInvestigationPdf', caseId).then(function (res) {
    btn.textContent = originalText;
    btn.disabled = false;
    var byteChars = atob(res.base64);
    var byteNumbers = new Array(byteChars.length);
    for (var i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
    var blob = new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
    var link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = res.fileName;
    link.click();
  }).catch(function (err) {
    btn.textContent = originalText;
    btn.disabled = false;
    toast('error', errMsg(err));
  });
}
document.getElementById('completed-export').addEventListener('click', function () {
  var q = document.getElementById('completed-search').value.toLowerCase();
  var d = document.getElementById('completed-disease-filter').value;
  var from = document.getElementById('completed-fromDate').value;
  var to = document.getElementById('completed-toDate').value;
  var rows = COMPLETED_CACHE.filter(function (r) {
    var matchQ = (r.Case_ID + r.Patient_Name + r.Mobile).toLowerCase().indexOf(q) > -1;
    var matchD = !d || r.Disease === d;
    var rDate = fmtDate(r.Reporting_Date);
    return matchQ && matchD && (!from || rDate >= from) && (!to || rDate <= to);
  });
  if (!rows.length) { toast('error', 'No completed cases to export with the current filters.'); return; }
  var headers = ['Case_ID', 'Patient_Name', 'Age', 'Gender', 'Disease', 'Mobile', 'Address', 'Ward', 'Area', 'Health_Centre', 'Case_Status', 'Closure_Reason', 'Out_City_Address', 'Out_City_Stay', 'Out_City_Info', 'Supervisor_Name', 'Reporting_Date', 'Updated_At'];
  var csv = headers.join(',') + '\n' + rows.map(function (r) {
    return headers.map(function (h) { return '"' + String(r[h] == null ? '' : r[h]).replace(/"/g, '""') + '"'; }).join(',');
  }).join('\n');
  var blob = new Blob([csv], { type: 'text/csv' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'RMC-SCSS-Completed-Cases-' + new Date().toISOString().substring(0, 10) + '.csv';
  link.click();
});
function applyCompletedFilters() {
  var q = document.getElementById('completed-search').value.toLowerCase();
  var d = document.getElementById('completed-disease-filter').value;
  var from = document.getElementById('completed-fromDate').value;
  var to = document.getElementById('completed-toDate').value;
  var rows = COMPLETED_CACHE.filter(function (r) {
    var matchQ = (r.Case_ID + r.Patient_Name + r.Mobile).toLowerCase().indexOf(q) > -1;
    var matchD = !d || r.Disease === d;
    var rDate = fmtDate(r.Reporting_Date);
    var matchFrom = !from || rDate >= from;
    var matchTo = !to || rDate <= to;
    return matchQ && matchD && matchFrom && matchTo;
  });
  renderCompletedTable(rows);
}
document.getElementById('completed-search').addEventListener('input', applyCompletedFilters);
document.getElementById('completed-disease-filter').addEventListener('change', applyCompletedFilters);
document.getElementById('completed-fromDate').addEventListener('change', applyCompletedFilters);
document.getElementById('completed-toDate').addEventListener('change', applyCompletedFilters);
document.getElementById('completed-clear-filters').addEventListener('click', function () {
  document.getElementById('completed-search').value = '';
  document.getElementById('completed-disease-filter').value = '';
  document.getElementById('completed-fromDate').value = '';
  document.getElementById('completed-toDate').value = '';
  renderCompletedTable(COMPLETED_CACHE);
});

/* ============================================================
   STEP 1: CONFIRM CASE
   ============================================================ */
var CONFIRM_CASE_ID = null;
function openConfirmCaseModal(caseId) {
  var c = PENDING_CACHE.find(function (r) { return r.Case_ID === caseId; });
  if (!c) return;
  CONFIRM_CASE_ID = caseId;
  document.getElementById('cc-case-info').innerHTML =
    infoRow('Case ID', c.Case_ID) + infoRow('Patient', c.Patient_Name) + infoRow('Disease', c.Disease) +
    infoRow('Mobile', c.Mobile) + infoRow('Address', c.Address) + infoRow('Ward', c.Ward);
  document.getElementById('cc-status').value = '';
  document.getElementById('cc-remarks').value = '';
  setHtml('cc-healthCentre', healthCentreOptionsForWard(c.Ward));
  document.getElementById('cc-healthCentre').value = c.Health_Centre || '';
  document.getElementById('cc-patientName').value = c.Patient_Name || '';
  document.getElementById('cc-age').value = (c.Age === undefined || c.Age === null) ? '' : c.Age;
  document.getElementById('cc-gender').value = c.Gender || '';
  document.getElementById('cc-mobile').value = c.Mobile || '';
  document.getElementById('cc-address').value = c.Address || '';
  document.getElementById('cc-edit-details').open = false;
  CC_ORIG_WARD = c.Ward || '';
  ['cc-nf-reason', 'cc-out-address', 'cc-out-stay', 'cc-out-info'].forEach(function (id) { document.getElementById(id).value = ''; });
  setHtml('cc-ward', wardOptionsAll_(CC_ORIG_WARD));
  document.getElementById('cc-ward').value = CC_ORIG_WARD;
  CC_WARD = c.Ward || '';
  CC_AREA = null;
  document.getElementById('cc-area').value = c.Area || '';
  if (c.Area) CC_AREA = { name: c.Area, isNew: false };
  syncCcAreaVisibility();
  syncCcWardMode();
  callServer('getAreas').then(function (rows) { STATE.areas = rows || []; }).catch(function () { /* list just stays as last loaded */ });
  openModal('modal-confirmcase');
}
document.getElementById('cc-save').addEventListener('click', function () {
  var newWard = val('cc-ward');
  if (newWard && newWard !== CC_ORIG_WARD) {   // transfer to another ward instead of confirming
    showLoader('Saving...');
    callServer('transferCase', CONFIRM_CASE_ID, {
      newWard: newWard, remarks: val('cc-remarks'),
      patientName: val('cc-patientName'), age: val('cc-age'), gender: val('cc-gender'), mobile: val('cc-mobile'), address: val('cc-address')
    }).then(function (res) {
      hideLoader(); closeModal('modal-confirmcase'); toast('success', res.message);
      loadPendingCases();
    }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
    return;
  }
  var status = val('cc-status');
  if (!status) { toast('error', 'Select a case status.'); return; }
  showLoader('Saving...');
  submitConfirmCase_(status).then(function (res) {
    hideLoader(); closeModal('modal-confirmcase'); toast('success', res.message);
    loadPendingCases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});

/* ============================================================
   STEP 2: FIELD INVESTIGATION (digitized paper form)
   ============================================================ */
var INV_CASE_ID = null;
var INV_FIELD_IDS = [
  'inv-date', 'inv-familyMembers', 'inv-occupation', 'inv-occupationAddress',
  'inv-feverStartDate', 'inv-otherSymptoms', 'inv-treatmentHospitalAddress', 'inv-currentLocation', 'inv-currentLocationAddress',
  'inv-travelHistory', 'inv-travelDate', 'inv-travelPlace', 'inv-travelForTreatment', 'inv-travelTreatmentDate', 'inv-travelTreatmentPlace',
  'inv-nearbyIllnessDetails', 'inv-rtpcrDetails', 'inv-fieldWorkers',
  'inv-indoorSurveyed', 'inv-indoorPositive', 'inv-containersSurveyed', 'inv-containersPositive',
  'inv-peraSurveyed', 'inv-peraPositive', 'inv-foggingSurveyed', 'inv-foggingDone', 'inv-foggingMachines',
  'inv-noticeCount', 'inv-fineAmount', 'inv-bloodSlideCount', 'inv-otherCount',
  'inv-specialRemarks', 'inv-informantName', 'inv-informantRelation', 'inv-followupDate', 'inv-remarks'
];

/* Hide fields that only matter when a related Yes/Other answer is picked - less to scan/type for the common case. */
function syncTravelFieldVisibility() {
  var travelled = val('inv-travelHistory') === 'true';
  document.getElementById('inv-travelDate-wrap').style.display = travelled ? 'flex' : 'none';
  document.getElementById('inv-travelPlace-wrap').style.display = travelled ? 'flex' : 'none';
  var forTreatment = val('inv-travelForTreatment') === 'true';
  document.getElementById('inv-travelTreatmentDate-wrap').style.display = forTreatment ? 'flex' : 'none';
  document.getElementById('inv-travelTreatmentPlace-wrap').style.display = forTreatment ? 'flex' : 'none';
}
function syncLocationFieldVisibility() {
  var isOther = val('inv-currentLocation').indexOf('Other') === 0;
  document.getElementById('inv-currentLocationAddress-wrap').style.display = isOther ? 'flex' : 'none';
}
function syncFollowUpFieldVisibility() {
  document.getElementById('inv-followupDate-wrap').style.display = (val('inv-followup') === 'true') ? 'flex' : 'none';
}
document.getElementById('inv-travelHistory').addEventListener('change', syncTravelFieldVisibility);
document.getElementById('inv-travelForTreatment').addEventListener('change', syncTravelFieldVisibility);
document.getElementById('inv-currentLocation').addEventListener('change', syncLocationFieldVisibility);
document.getElementById('inv-followup').addEventListener('change', syncFollowUpFieldVisibility);

function startInvestigationUi(caseId, source) {
  showLoader('Opening investigation...');
  callServer('startInvestigation', caseId).then(function (res) {
    hideLoader();
    INV_CASE_ID = caseId;
    INV_RETURN = source || 'myinv';
    var c = res.caseData, inv = res.investigation || {};
    document.getElementById('inv-case-info').innerHTML =
      infoRow('Case ID', c.Case_ID) + infoRow('Patient', c.Patient_Name) + infoRow('Age / Gender', c.Age + ' / ' + c.Gender) +
      infoRow('Disease', c.Disease) + infoRow('Mobile', c.Mobile) + infoRow('Address', c.Address) + infoRow('Ward', c.Ward) +
      infoRow('Health Centre', c.Health_Centre) +
      infoRow('Area / Society', c.Area);

    INV_FIELD_IDS.forEach(function (id) { document.getElementById(id).value = ''; });
    document.getElementById('inv-followup').value = 'false';

    document.getElementById('inv-date').value = fmtDate(inv.Investigation_Date) || '';
    document.getElementById('inv-familyMembers').value = inv.Family_Members || '';
    document.getElementById('inv-occupation').value = inv.Occupation || '';
    document.getElementById('inv-occupationAddress').value = inv.Occupation_Address || '';
    document.getElementById('inv-feverStartDate').value = fmtDate(inv.Fever_Start_Date) || '';
    document.getElementById('inv-otherSymptoms').value = inv.Other_Symptoms || '';
    document.getElementById('inv-treatmentHospitalAddress').value = inv.Treatment_Hospital_Address || '';
    document.getElementById('inv-currentLocation').value = inv.Current_Location || '';
    document.getElementById('inv-currentLocationAddress').value = inv.Current_Location_Address || '';
    document.getElementById('inv-travelHistory').value = (String(inv.Travel_History).toUpperCase() === 'TRUE') ? 'true' : 'false';
    document.getElementById('inv-travelDate').value = fmtDate(inv.Travel_Date) || '';
    document.getElementById('inv-travelPlace').value = inv.Travel_Place || '';
    document.getElementById('inv-travelForTreatment').value = (String(inv.Travel_For_Treatment).toUpperCase() === 'TRUE') ? 'true' : 'false';
    document.getElementById('inv-travelTreatmentDate').value = fmtDate(inv.Travel_Treatment_Date) || '';
    document.getElementById('inv-travelTreatmentPlace').value = inv.Travel_Treatment_Place || '';
    syncTravelFieldVisibility();
    syncLocationFieldVisibility();
    document.getElementById('inv-nearbyIllnessDetails').value = inv.Nearby_Illness_Details || '';
    document.getElementById('inv-rtpcrDetails').value = inv.RTPCR_Details || '';
    document.getElementById('inv-fieldWorkers').value = inv.Field_Workers || '';
    document.getElementById('inv-indoorSurveyed').value = inv.Indoor_Surveyed || '';
    document.getElementById('inv-indoorPositive').value = inv.Indoor_Positive || '';
    document.getElementById('inv-containersSurveyed').value = inv.Containers_Surveyed || '';
    document.getElementById('inv-containersPositive').value = inv.Containers_Positive || '';
    document.getElementById('inv-peraSurveyed').value = inv.Pera_Surveyed || '';
    document.getElementById('inv-peraPositive').value = inv.Pera_Positive || '';
    document.getElementById('inv-foggingSurveyed').value = inv.Fogging_Surveyed || '';
    document.getElementById('inv-foggingDone').value = inv.Fogging_Done || '';
    document.getElementById('inv-foggingMachines').value = inv.Fogging_Machines || '';
    document.getElementById('inv-noticeCount').value = inv.Notice_Count || '';
    document.getElementById('inv-fineAmount').value = inv.Fine_Amount || '';
    document.getElementById('inv-bloodSlideCount').value = inv.Blood_Slide_Count || '';
    document.getElementById('inv-otherCount').value = inv.Other_Count || '';
    document.getElementById('inv-specialRemarks').value = inv.Special_Remarks || '';
    document.getElementById('inv-informantName').value = inv.Informant_Name || '';
    document.getElementById('inv-informantRelation').value = inv.Informant_Relation || '';
    document.getElementById('inv-followup').value = (String(inv.Follow_Up_Required).toUpperCase() === 'TRUE') ? 'true' : 'false';
    document.getElementById('inv-followupDate').value = fmtDate(inv.Follow_Up_Date) || '';
    syncFollowUpFieldVisibility();
    document.getElementById('inv-remarks').value = inv.Remarks || '';

    setInvUpdateMode_(res);
    openModal('modal-investigation');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('inv-save').addEventListener('click', function () {
  if (!val('inv-date')) { toast('error', 'Investigation date is required.'); return; }
  var data = {
    caseId: INV_CASE_ID,
    investigationDate: val('inv-date'),
    familyMembers: val('inv-familyMembers'),
    occupation: val('inv-occupation'),
    occupationAddress: val('inv-occupationAddress'),
    feverStartDate: val('inv-feverStartDate'),
    otherSymptoms: val('inv-otherSymptoms'),
    treatmentHospitalAddress: val('inv-treatmentHospitalAddress'),
    currentLocation: val('inv-currentLocation'),
    currentLocationAddress: val('inv-currentLocationAddress'),
    travelHistory: val('inv-travelHistory') === 'true',
    travelDate: val('inv-travelDate'),
    travelPlace: val('inv-travelPlace'),
    travelForTreatment: val('inv-travelForTreatment') === 'true',
    travelTreatmentDate: val('inv-travelTreatmentDate'),
    travelTreatmentPlace: val('inv-travelTreatmentPlace'),
    nearbyIllnessDetails: val('inv-nearbyIllnessDetails'),
    rtpcrDetails: val('inv-rtpcrDetails'),
    fieldWorkers: val('inv-fieldWorkers'),
    indoorSurveyed: val('inv-indoorSurveyed'),
    indoorPositive: val('inv-indoorPositive'),
    containersSurveyed: val('inv-containersSurveyed'),
    containersPositive: val('inv-containersPositive'),
    peraSurveyed: val('inv-peraSurveyed'),
    peraPositive: val('inv-peraPositive'),
    foggingSurveyed: val('inv-foggingSurveyed'),
    foggingDone: val('inv-foggingDone'),
    foggingMachines: val('inv-foggingMachines'),
    noticeCount: val('inv-noticeCount'),
    fineAmount: val('inv-fineAmount'),
    bloodSlideCount: val('inv-bloodSlideCount'),
    otherCount: val('inv-otherCount'),
    specialRemarks: val('inv-specialRemarks'),
    informantName: val('inv-informantName'),
    informantRelation: val('inv-informantRelation'),
    followUpRequired: val('inv-followup') === 'true',
    followUpDate: val('inv-followupDate'),
    remarks: val('inv-remarks')
  };
  showLoader('Saving investigation...');
  callServer('saveInvestigation', data).then(function (res) {
    hideLoader(); closeModal('modal-investigation'); toast('success', res.message);
    if (INV_RETURN === 'completed') loadCompletedCases(); else loadMyInvestigationCases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});

/* ============================================================
   DASHBOARD
   ============================================================ */
function loadDashboard() {
  showLoader('Loading dashboard...');
  document.getElementById('dashboard-sub').textContent = (STATE.user.role === 'Admin') ? 'City-wide statistics' : 'Statistics for ' + wardSummary_(STATE.user);
  callServer('getDashboardStats', {}).then(function (stats) {
    hideLoader();
    document.getElementById('dashboard-cards').innerHTML = [
      { label: "Today's Cases", value: stats.todaysCases, page: 'dashboard' },
      { label: 'Unknown Cases', value: stats.unknownCases, cls: 'orange', page: 'unknown' },
      { label: 'Pending Investigation', value: stats.pendingInvestigation, cls: 'red', page: 'pending' },
      { label: 'Completed Cases', value: stats.completedCases, cls: 'green', page: 'completed' }
    ].map(cardHtml).join('');

    renderMiniTable('dash-disease', stats.byDisease, 'Disease', 'Cases');
    renderWardHeatmap('dash-ward', stats.byWard);
    renderMiniTable('dash-status', stats.byStatus, 'Status', 'Cases');
    renderMonthlyTrendByDisease('dash-monthly', stats.monthlyByDisease);
    renderAreaHeatmap('dash-area', stats.areaRanking);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
/**
 * Ward-wise case load shown as a colour-graded horizontal bar chart -
 * a lightweight stand-in for a true geographic heat map (which would
 * need real ward-boundary GPS/GIS data we don't have) that still makes
 * high-case wards visually obvious at a glance.
 */
function renderWardHeatmap(containerId, obj) {
  obj = obj || {};
  var entries = Object.keys(obj).map(function (k) { return { ward: k, count: obj[k] }; }).sort(function (a, b) { return b.count - a.count; });
  var container = document.getElementById(containerId);
  if (!entries.length) { container.innerHTML = '<table><tbody><tr class="empty-row"><td>No data</td></tr></tbody></table>'; return; }
  var max = entries[0].count || 1;
  var rows = entries.map(function (e) {
    var pct = Math.round((e.count / max) * 100);
    var color = pct >= 70 ? 'var(--danger)' : (pct >= 35 ? '#e08e0b' : 'var(--success)');
    return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0;">' +
      '<div style="width:90px;font-size:12.5px;font-weight:600;color:var(--navy-dark);flex-shrink:0;">' + esc(e.ward) + '</div>' +
      '<div style="flex:1;background:#eef1f5;border-radius:5px;overflow:hidden;height:18px;">' +
      '<div style="width:' + pct + '%;background:' + color + ';height:100%;border-radius:5px;"></div></div>' +
      '<div style="width:34px;text-align:right;font-size:12.5px;font-weight:700;color:var(--navy-dark);flex-shrink:0;">' + e.count + '</div>' +
      '</div>';
  }).join('');
  container.innerHTML = '<div style="padding:4px 2px;">' + rows + '</div>' +
    '<div class="footnote">Red = highest case load relative to other wards, orange = moderate, green = lowest \u2014 based on total reported cases per ward. This ranks wards by case count; it is not a geographic map (no ward boundary/GPS data is available yet).</div>';
}
/**
 * Monthly Trend broken out by disease - one column per disease that
 * actually appears in the data (so it covers Dengue, Malaria,
 * Chikungunya, and anything added later without hardcoding names),
 * plus a Total column.
 */
function renderMonthlyTrendByDisease(containerId, monthlyByDisease) {
  monthlyByDisease = monthlyByDisease || {};
  var months = Object.keys(monthlyByDisease).sort();
  var container = document.getElementById(containerId);
  if (!months.length) { container.innerHTML = '<table><tbody><tr class="empty-row"><td>No data</td></tr></tbody></table>'; return; }
  var diseaseSet = {};
  months.forEach(function (m) { Object.keys(monthlyByDisease[m]).forEach(function (d) { diseaseSet[d] = true; }); });
  var diseases = Object.keys(diseaseSet).sort();
  var headerCells = '<th>Month</th>' + diseases.map(function (d) { return '<th>' + esc(d) + '</th>'; }).join('') + '<th>Total</th>';
  var bodyRows = months.map(function (m) {
    var total = 0;
    var cells = diseases.map(function (d) {
      var count = monthlyByDisease[m][d] || 0;
      total += count;
      return '<td>' + count + '</td>';
    }).join('');
    return '<tr><td>' + esc(m) + '</td>' + cells + '<td><strong>' + total + '</strong></td></tr>';
  }).join('');
  container.innerHTML = '<table><thead><tr>' + headerCells + '</tr></thead><tbody>' + bodyRows + '</tbody></table>';
}
function renderMiniTable(containerId, obj, keyLabel, valLabel) {
  obj = obj || {};
  var keys = Object.keys(obj);
  if (!keys.length) { document.getElementById(containerId).innerHTML = '<table><tbody><tr class="empty-row"><td>No data</td></tr></tbody></table>'; return; }
  var rows = keys.sort().map(function (k) { return '<tr><td>' + esc(k) + '</td><td>' + obj[k] + '</td></tr>'; }).join('');
  document.getElementById(containerId).innerHTML = '<table><thead><tr><th>' + keyLabel + '</th><th>' + valLabel + '</th></tr></thead><tbody>' + rows + '</tbody></table>';
}

/* ============================================================
   REPORTS
   ============================================================ */
var REPORT_CACHE = { rows: [], summary: {} };
function loadReportFilters() {
  // dropdowns already populated globally; nothing else to prep here
}
document.getElementById('rpt-run').addEventListener('click', runReport);
function runReport() {
  var filters = {
    fromDate: val('rpt-fromDate'), toDate: val('rpt-toDate'), disease: val('rpt-disease'),
    ward: val('rpt-ward'), healthCentre: val('rpt-healthCentre'), status: val('rpt-status')
  };
  showLoader('Generating report...');
  callServer('getReportData', filters).then(function (res) {
    hideLoader();
    REPORT_CACHE = res;
    document.getElementById('rpt-summary-cards').innerHTML = [
      { label: 'Total Cases', value: res.summary.total },
      { label: 'Pending', value: res.summary.pending, cls: 'orange' },
      { label: 'Completed', value: res.summary.completed, cls: 'green' }
    ].map(cardHtml).join('');
    var tbody = document.getElementById('rpt-tbody');
    if (!res.rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="9">No records match these filters.</td></tr>'; return; }
    tbody.innerHTML = res.rows.map(function (r) {
      return '<tr><td>' + esc(r.Case_ID) + '</td><td>' + esc(r.Patient_Name) + '</td><td>' + esc(r.Disease) + '</td>' +
        '<td>' + esc(r.Ward) + '</td><td>' + esc(r.Health_Centre) + '</td><td>' + statusPill(r.Case_Status) + '</td>' +
        '<td>' + esc(r.Assignment_Status) + '</td><td>' + esc(r.Supervisor) + '</td><td>' + fmtDate(r.Reporting_Date) + '</td></tr>';
    }).join('');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('rpt-export').addEventListener('click', function () {
  if (!REPORT_CACHE.rows.length) { toast('error', 'Run a report first.'); return; }
  var headers = ['Case_ID', 'Patient_Name', 'Disease', 'Ward', 'Health_Centre', 'Case_Status', 'Assignment_Status', 'Supervisor', 'Reporting_Date', 'Mobile', 'Address'];
  var csv = headers.join(',') + '\n' + REPORT_CACHE.rows.map(function (r) {
    return headers.map(function (h) { return '"' + String(r[h] == null ? '' : r[h]).replace(/"/g, '""') + '"'; }).join(',');
  }).join('\n');
  var blob = new Blob([csv], { type: 'text/csv' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'RMC-SCSS-Report-' + new Date().toISOString().substring(0, 10) + '.csv';
  link.click();
});
document.getElementById('rpt-print').addEventListener('click', function () { window.print(); });

/* ============================================================
   USER MASTER
   ============================================================ */
var USERS_CACHE = [];
function loadUsers() {
  showLoader('Loading users...');
  callServer('getUsers').then(function (rows) {
    hideLoader();
    USERS_CACHE = rows;
    renderUsersTable(rows);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderUsersTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('users-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="9">No users found.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (u) {
    var active = String(u.Active).toUpperCase() === 'TRUE';
    return '<tr><td>' + esc(u.User_ID) + '</td><td>' + esc(u.Employee_Name) + '</td><td>' + esc(u.Gmail) + '</td>' +
      '<td>' + esc(u.Mobile) + '</td><td>' + esc(u.Role) + '</td><td>' + esc(u.Ward) + '</td>' +
      '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
      '<td>' + fmtDate(u.Last_Login) + '</td>' +
      '<td><button class="btn-icon" onclick="editUser(\'' + u.User_ID + '\')">Edit</button> ' +
      '<button class="btn-icon" onclick="toggleUserActive(\'' + u.User_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
  }).join('');
}
document.getElementById('user-search').addEventListener('input', function (e) {
  var q = e.target.value.toLowerCase();
  renderUsersTable(USERS_CACHE.filter(function (u) { return (u.Employee_Name + u.Gmail + u.Role).toLowerCase().indexOf(q) > -1; }));
});

/* Any WARD_ROLES_CLIENT role (Supervisor, Malaria Inspector, or future roles) picks
   one or more wards via the same checkbox list - a Supervisor covering exactly one
   ward is just the common case, not a hard rule, and the same ward can be ticked
   for multiple people. */
function syncUserWardUi() {
  var role = val('usr-role');
  var multi = document.getElementById('usr-ward-wrap-multi');
  multi.style.display = (WARD_ROLES_CLIENT.indexOf(role) !== -1) ? 'block' : 'none';
}
document.getElementById('usr-role').addEventListener('change', syncUserWardUi);

function setCheckedWards(wardCsv) {
  var selected = String(wardCsv || '').split(',').map(function (w) { return w.trim().toLowerCase(); });
  document.querySelectorAll('.usr-ward-cb').forEach(function (cb) {
    cb.checked = selected.indexOf(cb.value.toLowerCase()) !== -1;
  });
}
function getCheckedWards() {
  return Array.prototype.slice.call(document.querySelectorAll('.usr-ward-cb:checked')).map(function (cb) { return cb.value; }).join(',');
}

document.getElementById('btn-add-user').addEventListener('click', function () {
  document.getElementById('user-modal-title').textContent = 'Add User';
  ['usr-userId', 'usr-employeeName', 'usr-gmail', 'usr-mobile', 'usr-role', 'usr-pin'].forEach(function (id) { document.getElementById(id).value = ''; });
  document.getElementById('usr-gmail').disabled = false;
  document.getElementById('usr-pin-required').style.display = 'inline';
  document.getElementById('usr-pin-hint').textContent = 'Tell this person their PIN so they can log in. 4-6 digits.';
  setCheckedWards('');
  syncUserWardUi();
  openModal('modal-user');
});
function editUser(userId) {
  var u = USERS_CACHE.find(function (x) { return String(x.User_ID) === String(userId); });
  if (!u) return;
  document.getElementById('user-modal-title').textContent = 'Edit User';
  document.getElementById('usr-userId').value = u.User_ID;
  document.getElementById('usr-employeeName').value = u.Employee_Name;
  document.getElementById('usr-gmail').value = u.Gmail;
  document.getElementById('usr-mobile').value = u.Mobile;
  document.getElementById('usr-role').value = u.Role;
  document.getElementById('usr-pin').value = '';
  document.getElementById('usr-pin-required').style.display = 'none';
  document.getElementById('usr-pin-hint').textContent = 'Leave blank to keep their current PIN, or enter a new one to reset it.';
  setCheckedWards(WARD_ROLES_CLIENT.indexOf(u.Role) !== -1 ? u.Ward : '');
  syncUserWardUi();
  openModal('modal-user');
}
document.getElementById('usr-save').addEventListener('click', function () {
  var role = val('usr-role');
  var isWardRole = WARD_ROLES_CLIENT.indexOf(role) !== -1;
  var ward = isWardRole ? getCheckedWards() : '';
  if (isWardRole && !ward) {
    toast('error', 'Select at least one ward for this user.');
    return;
  }
  var userId = val('usr-userId');
  var pin = val('usr-pin');
  if (!userId && !pin) { toast('error', 'A PIN is required for a new user.'); return; }
  if (pin && !/^\d{4,6}$/.test(pin)) { toast('error', 'PIN must be 4 to 6 digits.'); return; }
  var data = {
    userId: userId || null, employeeName: val('usr-employeeName'), gmail: val('usr-gmail'),
    mobile: val('usr-mobile'), role: role, ward: ward, pin: pin || undefined
  };
  showLoader('Saving user...');
  callServer('saveUser', data).then(function (res) {
    hideLoader(); closeModal('modal-user'); toast('success', res.message); loadUsers();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleUserActive(userId, makeActive) {
  showLoader('Updating user...');
  callServer('setUserActive', userId, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadUsers();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   WARD MASTER
   ============================================================ */
var WARDS_CACHE = [];
function loadWards() {
  showLoader('Loading wards...');
  callServer('getWards').then(function (rows) {
    rows = rows || [];
    hideLoader(); WARDS_CACHE = rows; STATE.wards = rows; populateMasterDropdowns();
    var tbody = document.getElementById('wards-tbody');
    if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="5">No wards found.</td></tr>'; return; }
    tbody.innerHTML = rows.map(function (w) {
      var active = String(w.Active).toUpperCase() === 'TRUE';
      return '<tr><td>' + esc(w.Ward_ID) + '</td><td>' + esc(w.Ward_Name) + '</td><td>' + esc(w.Zone) + '</td>' +
        '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
        '<td><button class="btn-icon" onclick="editWard(\'' + w.Ward_ID + '\')">Edit</button> ' +
        '<button class="btn-icon" onclick="toggleWardActive(\'' + w.Ward_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
    }).join('');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('btn-add-ward').addEventListener('click', function () {
  document.getElementById('ward-modal-title').textContent = 'Add Ward';
  document.getElementById('wd-wardId').value = ''; document.getElementById('wd-wardName').value = ''; document.getElementById('wd-zone').value = '';
  openModal('modal-ward');
});
function editWard(wardId) {
  var w = WARDS_CACHE.find(function (x) { return x.Ward_ID === wardId; });
  if (!w) return;
  document.getElementById('ward-modal-title').textContent = 'Edit Ward';
  document.getElementById('wd-wardId').value = w.Ward_ID;
  document.getElementById('wd-wardName').value = w.Ward_Name;
  document.getElementById('wd-zone').value = w.Zone;
  openModal('modal-ward');
}
document.getElementById('wd-save').addEventListener('click', function () {
  var data = { wardId: val('wd-wardId') || null, wardName: val('wd-wardName'), zone: val('wd-zone') };
  showLoader('Saving ward...');
  callServer('saveWard', data).then(function (res) {
    hideLoader(); closeModal('modal-ward'); toast('success', res.message); loadWards();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleWardActive(wardId, makeActive) {
  showLoader('Updating ward...');
  callServer('setWardActive', wardId, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadWards();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   DISEASE MASTER
   ============================================================ */
var DISEASES_CACHE = [];
function loadDiseases() {
  showLoader('Loading diseases...');
  callServer('getDiseases').then(function (rows) {
    rows = rows || [];
    hideLoader(); DISEASES_CACHE = rows; STATE.diseases = rows; populateMasterDropdowns();
    var tbody = document.getElementById('diseases-tbody');
    if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="5">No diseases found.</td></tr>'; return; }
    tbody.innerHTML = rows.map(function (d) {
      var active = String(d.Active).toUpperCase() === 'TRUE';
      return '<tr><td>' + esc(d.Disease_ID) + '</td><td>' + esc(d.Disease_Name) + '</td><td>' + esc(d.Disease_Code) + '</td>' +
        '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
        '<td><button class="btn-icon" onclick="editDisease(\'' + d.Disease_ID + '\')">Edit</button> ' +
        '<button class="btn-icon" onclick="toggleDiseaseActive(\'' + d.Disease_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
    }).join('');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('btn-add-disease').addEventListener('click', function () {
  document.getElementById('disease-modal-title').textContent = 'Add Disease';
  document.getElementById('ds-diseaseId').value = ''; document.getElementById('ds-diseaseName').value = ''; document.getElementById('ds-diseaseCode').value = '';
  openModal('modal-disease');
});
function editDisease(diseaseId) {
  var d = DISEASES_CACHE.find(function (x) { return x.Disease_ID === diseaseId; });
  if (!d) return;
  document.getElementById('disease-modal-title').textContent = 'Edit Disease';
  document.getElementById('ds-diseaseId').value = d.Disease_ID;
  document.getElementById('ds-diseaseName').value = d.Disease_Name;
  document.getElementById('ds-diseaseCode').value = d.Disease_Code;
  openModal('modal-disease');
}
document.getElementById('ds-save').addEventListener('click', function () {
  var data = { diseaseId: val('ds-diseaseId') || null, diseaseName: val('ds-diseaseName'), diseaseCode: val('ds-diseaseCode') };
  showLoader('Saving disease...');
  callServer('saveDisease', data).then(function (res) {
    hideLoader(); closeModal('modal-disease'); toast('success', res.message); loadDiseases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleDiseaseActive(diseaseId, makeActive) {
  showLoader('Updating disease...');
  callServer('setDiseaseActive', diseaseId, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadDiseases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   HEALTH CENTRE MASTER
   ============================================================ */
var HC_CACHE = [];
function loadHealthCentres() {
  showLoader('Loading health centres...');
  callServer('getHealthCentres').then(function (rows) {
    rows = rows || [];
    hideLoader(); HC_CACHE = rows; STATE.healthCentres = rows; populateMasterDropdowns();
    var tbody = document.getElementById('hc-tbody');
    if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="7">No health centres found.</td></tr>'; return; }
    tbody.innerHTML = rows.map(function (h) {
      var active = String(h.Active).toUpperCase() === 'TRUE';
      return '<tr><td>' + esc(h.HealthCentre_ID) + '</td><td>' + esc(h.HealthCentre_Name) + '</td><td>' + esc(h.Ward) + '</td>' +
        '<td>' + esc(h.Address) + '</td><td>' + esc(h.Contact) + '</td>' +
        '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
        '<td><button class="btn-icon" onclick="editHc(\'' + h.HealthCentre_ID + '\')">Edit</button> ' +
        '<button class="btn-icon" onclick="toggleHcActive(\'' + h.HealthCentre_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
    }).join('');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
document.getElementById('btn-add-hc').addEventListener('click', function () {
  document.getElementById('hc-modal-title').textContent = 'Add Health Centre';
  ['hc-healthCentreId', 'hc-healthCentreName', 'hc-address', 'hc-contact'].forEach(function (id) { document.getElementById(id).value = ''; });
  openModal('modal-hc');
});
function editHc(id) {
  var h = HC_CACHE.find(function (x) { return x.HealthCentre_ID === id; });
  if (!h) return;
  document.getElementById('hc-modal-title').textContent = 'Edit Health Centre';
  document.getElementById('hc-healthCentreId').value = h.HealthCentre_ID;
  document.getElementById('hc-healthCentreName').value = h.HealthCentre_Name;
  document.getElementById('hc-ward').value = h.Ward;
  document.getElementById('hc-address').value = h.Address;
  document.getElementById('hc-contact').value = h.Contact;
  openModal('modal-hc');
}
document.getElementById('hc-save').addEventListener('click', function () {
  var data = {
    healthCentreId: val('hc-healthCentreId') || null, healthCentreName: val('hc-healthCentreName'),
    ward: val('hc-ward'), address: val('hc-address'), contact: val('hc-contact')
  };
  showLoader('Saving health centre...');
  callServer('saveHealthCentre', data).then(function (res) {
    hideLoader(); closeModal('modal-hc'); toast('success', res.message); loadHealthCentres();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleHcActive(id, makeActive) {
  showLoader('Updating health centre...');
  callServer('setHealthCentreActive', id, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadHealthCentres();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   HOSPITAL MASTER
   ============================================================ */
var HOSPITALS_CACHE = [];
function loadHospitals() {
  showLoader('Loading hospitals...');
  callServer('getHospitals').then(function (rows) {
    hideLoader(); HOSPITALS_CACHE = rows; STATE.hospitals = rows; populateMasterDropdowns();
    renderHospitalsTable(rows);
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderHospitalsTable(rows) {
  rows = rows || [];
  var tbody = document.getElementById('hospitals-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="6">No hospitals found.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (h) {
    var active = String(h.Active).toUpperCase() === 'TRUE';
    return '<tr><td>' + esc(h.Hospital_ID) + '</td><td>' + esc(h.Hospital_Name) + '</td><td>' + esc(h.Address) + '</td><td>' + esc(h.Contact) + '</td>' +
      '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
      '<td><button class="btn-icon" onclick="editHospital(\'' + h.Hospital_ID + '\')">Edit</button> ' +
      '<button class="btn-icon" onclick="toggleHospitalActive(\'' + h.Hospital_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
  }).join('');
}
document.getElementById('hospital-search').addEventListener('input', function (e) {
  var q = e.target.value.toLowerCase();
  renderHospitalsTable(HOSPITALS_CACHE.filter(function (h) { return (h.Hospital_Name + h.Address).toLowerCase().indexOf(q) > -1; }));
});
document.getElementById('btn-add-hospital').addEventListener('click', function () {
  document.getElementById('hospital-modal-title').textContent = 'Add Hospital';
  ['hos-hospitalId', 'hos-hospitalName', 'hos-address', 'hos-contact'].forEach(function (id) { document.getElementById(id).value = ''; });
  openModal('modal-hospital');
});
function editHospital(id) {
  var h = HOSPITALS_CACHE.find(function (x) { return x.Hospital_ID === id; });
  if (!h) return;
  document.getElementById('hospital-modal-title').textContent = 'Edit Hospital';
  document.getElementById('hos-hospitalId').value = h.Hospital_ID;
  document.getElementById('hos-hospitalName').value = h.Hospital_Name;
  document.getElementById('hos-address').value = h.Address;
  document.getElementById('hos-contact').value = h.Contact;
  openModal('modal-hospital');
}
document.getElementById('hos-save').addEventListener('click', function () {
  var data = {
    hospitalId: val('hos-hospitalId') || null, hospitalName: val('hos-hospitalName'),
    address: val('hos-address'), contact: val('hos-contact')
  };
  showLoader('Saving hospital...');
  callServer('saveHospital', data).then(function (res) {
    hideLoader(); closeModal('modal-hospital'); toast('success', res.message); loadHospitals();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleHospitalActive(id, makeActive) {
  showLoader('Updating hospital...');
  callServer('setHospitalActive', id, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadHospitals();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   AREA / SOCIETY (Confirm Case typeahead + Admin master)
   ============================================================ */
var CC_AREA = null;   // chosen area for the case being confirmed: { name, isNew }
var CC_WARD = '';

function ccAreaActiveInWard_() {
  var ward = (CC_WARD || '').trim().toLowerCase();
  return (STATE.areas || []).filter(function (a) {
    return String(a.Active).toUpperCase() === 'TRUE' && String(a.Ward).trim().toLowerCase() === ward;
  });
}
function syncCcAreaVisibility() {
  document.getElementById('cc-area-wrap').style.display = (val('cc-status') === 'Case Confirmed') ? 'flex' : 'none';
  document.getElementById('cc-area-list').style.display = 'none';
}
function renderCcAreaList() {
  var typed = val('cc-area').trim().replace(/\s+/g, ' ');
  var typedLower = typed.toLowerCase();
  var list = document.getElementById('cc-area-list');
  var inWard = ccAreaActiveInWard_();
  var matches = inWard.filter(function (a) { return !typedLower || String(a.Area_Name).toLowerCase().indexOf(typedLower) !== -1; });
  var html = matches.slice(0, 60).map(function (a) {
    return '<div class="area-item" data-area="' + esc(a.Area_Name) + '">' + esc(a.Area_Name) + '</div>';
  }).join('');
  var exact = inWard.some(function (a) { return String(a.Area_Name).trim().toLowerCase() === typedLower; });
  if (typed && !exact) {
    var label = t('areaCreateNew').replace('{name}', typed).replace('{ward}', CC_WARD);
    html += '<div class="area-item area-create" data-new="' + esc(typed) + '">+ ' + esc(label) + '</div>';
  }
  list.innerHTML = html;
  list.style.display = html ? 'block' : 'none';
}
document.getElementById('cc-area').addEventListener('input', function () { CC_AREA = null; renderCcAreaList(); });
document.getElementById('cc-area').addEventListener('focus', renderCcAreaList);
document.getElementById('cc-area').addEventListener('blur', function () {
  setTimeout(function () { document.getElementById('cc-area-list').style.display = 'none'; }, 150);
});
document.getElementById('cc-area-list').addEventListener('mousedown', function (e) {
  e.preventDefault();
  var item = e.target.closest('.area-item');
  if (!item) return;
  var isNew = item.hasAttribute('data-new');
  var name = isNew ? item.getAttribute('data-new') : item.getAttribute('data-area');
  CC_AREA = { name: name, isNew: isNew };
  document.getElementById('cc-area').value = name;
  document.getElementById('cc-area-list').style.display = 'none';
});
document.getElementById('cc-status').addEventListener('change', syncCcAreaVisibility);

/** Builds the confirm request; for "Case Confirmed" the area must come from the list (or be explicitly created). */
function submitConfirmCase_(status) {
  var payload = {
    caseStatus: status, healthCentre: val('cc-healthCentre'), remarks: val('cc-remarks'),
    patientName: val('cc-patientName'), age: val('cc-age'), gender: val('cc-gender'), mobile: val('cc-mobile'), address: val('cc-address')
  };
  if (status === 'Case Confirmed') {
    var typed = val('cc-area').trim().replace(/\s+/g, ' ');
    var chosen = (CC_AREA && typed && CC_AREA.name.toLowerCase() === typed.toLowerCase()) ? CC_AREA : null;
    if (!chosen && typed) {
      var existing = ccAreaActiveInWard_().filter(function (a) { return String(a.Area_Name).trim().toLowerCase() === typed.toLowerCase(); })[0];
      if (existing) chosen = { name: existing.Area_Name, isNew: false };
    }
    if (!chosen) return Promise.reject(new Error(t('areaRequired')));
    payload.area = chosen.name;
    payload.areaIsNew = !!chosen.isNew;
  }
  if (status === 'Patient Not Found') {
    payload.reason = val('cc-nf-reason');
    if (!payload.reason) return Promise.reject(new Error(t('nfReasonRequired')));
    if (payload.reason === 'Other' && !String(payload.remarks || '').trim()) return Promise.reject(new Error(t('nfOtherNeedsRemarks')));
  }
  if (status === 'Out Of City') {
    payload.outAddress = val('cc-out-address').trim(); payload.outStay = val('cc-out-stay').trim(); payload.outInfo = val('cc-out-info').trim();
    if (!payload.outAddress || !payload.outStay) return Promise.reject(new Error(t('outRequired')));
  }
  return callServer('confirmCase', CONFIRM_CASE_ID, payload);
}

/** Dashboard: areas ranked by confirmed cases, colour-graded like the ward ranking. */
function renderAreaHeatmap(containerId, list) {
  list = list || [];
  var container = document.getElementById(containerId);
  if (!list.length) { container.innerHTML = '<div class="footnote">' + esc(t('areaNoData')) + '</div>'; return; }
  var max = list[0].count || 1;
  var rows = list.map(function (e) {
    var pct = Math.round((e.count / max) * 100);
    var color = pct >= 70 ? 'var(--danger)' : (pct >= 35 ? '#e08e0b' : 'var(--success)');
    return '<div style="display:flex;align-items:center;gap:10px;padding:6px 0;">' +
      '<div style="width:190px;font-size:12.5px;font-weight:600;color:var(--navy-dark);flex-shrink:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="' + esc(e.area + ' (' + e.ward + ')') + '">' +
      esc(e.area) + ' <span style="font-weight:400;color:var(--text-muted);">\u00b7 ' + esc(e.ward) + '</span></div>' +
      '<div style="flex:1;background:#eef1f5;border-radius:5px;overflow:hidden;height:18px;"><div style="width:' + pct + '%;background:' + color + ';height:100%;border-radius:5px;"></div></div>' +
      '<div style="width:34px;text-align:right;font-size:12.5px;font-weight:700;color:var(--navy-dark);flex-shrink:0;">' + e.count + '</div></div>';
  }).join('');
  container.innerHTML = '<div style="padding:4px 2px;">' + rows + '</div><div class="footnote">' + esc(t('areaNote')) + '</div>';
}

/* ---- Admin: Area / Society Master ---- */
var AREAS_CACHE = [];
function loadAreas() {
  showLoader('Loading areas...');
  callServer('getAreasAdmin').then(function (rows) {
    hideLoader(); AREAS_CACHE = rows || []; STATE.areas = AREAS_CACHE;
    renderAreasTable();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderAreasTable() {
  var q = (document.getElementById('area-search').value || '').toLowerCase();
  var rows = AREAS_CACHE.filter(function (a) { return !q || (a.Area_Name + ' ' + a.Ward).toLowerCase().indexOf(q) > -1; })
    .sort(function (a, b) { return String(a.Ward).localeCompare(String(b.Ward)) || String(a.Area_Name).localeCompare(String(b.Area_Name)); });
  var tbody = document.getElementById('areas-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="6">No areas yet \u2014 they appear as field staff confirm cases.</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (a) {
    var active = String(a.Active).toUpperCase() === 'TRUE';
    return '<tr><td>' + esc(a.Area_ID) + '</td><td>' + esc(a.Area_Name) + '</td><td>' + esc(a.Ward) + '</td><td>' + esc(a.Created_By_Name || a.Created_By) + '</td>' +
      '<td>' + (active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
      '<td><button class="btn-icon" onclick="openAreaRename(\'' + a.Area_ID + '\')">Rename / Merge</button> ' +
      '<button class="btn-icon" onclick="toggleAreaActive(\'' + a.Area_ID + '\',' + !active + ')">' + (active ? 'Deactivate' : 'Activate') + '</button></td></tr>';
  }).join('');
}
document.getElementById('area-search').addEventListener('input', renderAreasTable);
function openAreaRename(areaId) {
  var a = AREAS_CACHE.find(function (x) { return x.Area_ID === areaId; });
  if (!a) return;
  document.getElementById('ar-areaId').value = a.Area_ID;
  document.getElementById('ar-info').innerHTML = infoRow('Area', a.Area_Name) + infoRow('Ward', a.Ward);
  document.getElementById('ar-newName').value = a.Area_Name;
  openModal('modal-area');
}
document.getElementById('ar-save').addEventListener('click', function () {
  showLoader('Saving...');
  callServer('renameArea', val('ar-areaId'), val('ar-newName')).then(function (res) {
    hideLoader(); closeModal('modal-area'); toast('success', res.message); loadAreas();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleAreaActive(areaId, makeActive) {
  showLoader('Updating...');
  callServer('setAreaActive', areaId, makeActive).then(function (res) {
    hideLoader(); toast('success', res.message); loadAreas();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   HOSPITAL / LAB - third-party reporters
   ============================================================ */
function labStatusPill(key, reason, r) {
  var cls = key === 'confirmed' ? 'pill-completed' : (key === 'untraced' ? 'pill-confirmed' : 'pill-unknown');
  var label = key === 'confirmed' ? t('labStatusConfirmed') : (key === 'untraced' ? t('labStatusUntraced') : t('labStatusPending'));
  var lines = [];
  if (key === 'untraced') {
    if (reason) lines.push(reason);
    if (r && r.detail) {
      var d = String(r.detail);
      lines.push(t('labReason') + ': ' + (d.indexOf('Other: ') === 0 ? reasonLabel_('Other') + ' - ' + d.slice(7) : reasonLabel_(d)));
    }
    if (r && r.outAddress) lines.push(t('outAddress') + ': ' + r.outAddress);
    if (r && r.outStay) lines.push(t('outStay') + ': ' + r.outStay);
    if (r && r.outInfo) lines.push(t('outInfo') + ': ' + r.outInfo);
  }
  var extra = lines.length ? '<div class="footnote" style="margin:3px 0 0;">' + lines.map(esc).join('<br>') + '</div>' : '';
  return '<span class="pill ' + cls + '">' + esc(label) + '</span>' + extra;
}

/* ---- Lab portal: my submitted cases ---- */
function loadLabCases() {
  showLoader('Loading...');
  callServer('getMyLabCases').then(function (res) {
    hideLoader();
    var s = res.summary || {};
    document.getElementById('labcases-cards').innerHTML = [
      { label: t('labTotalSubmitted'), value: s.total || 0, cls: '' },
      { label: t('labStatusConfirmed'), value: s.confirmed || 0, cls: 'green' },
      { label: t('labStatusUntraced'), value: s.untraced || 0, cls: 'red' },
      { label: t('labStatusPending'), value: s.pending || 0, cls: 'orange' }
    ].map(cardHtml).join('');
    var rows = res.rows || [];
    var tbody = document.getElementById('labcases-tbody');
    if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="7">' + esc(t('labNoCases')) + '</td></tr>'; return; }
    tbody.innerHTML = rows.map(function (r) {
      return '<tr><td>' + esc(r.Case_ID) + '</td><td>' + esc(r.Reporting_Date) + '</td><td>' + esc(r.Patient_Name) + '</td><td>' + esc(r.Age) +
        '</td><td>' + esc(r.Disease) + '</td><td>' + esc(r.Mobile) + '</td><td>' + labStatusPill(r.labStatus, r.reason, r) + '</td></tr>';
    }).join('');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ---- Lab portal: submit a case ---- */
document.getElementById('lc-disease').addEventListener('change', function () {
  setHtml('lc-testType', testTypeOptionsForDisease(this.value));
});
document.getElementById('lc-save').addEventListener('click', function () {
  var data = {
    patientName: val('lc-patientName'), age: val('lc-age'), gender: val('lc-gender'), mobile: val('lc-mobile'),
    address: val('lc-address'), disease: val('lc-disease'), testType: val('lc-testType'),
    reportDate: val('lc-reportDate'), remarks: val('lc-remarks')
  };
  var dateErr = labReportDateError_(data.reportDate);
  if (dateErr) { toast('error', dateErr); return; }
  var rejection = rejectedTestTypeReason(data.disease, data.testType);
  if (rejection) { toast('error', rejection); return; }
  showLoader('Saving...');
  callServer('saveLabCase', data).then(function (res) {
    hideLoader(); toast('success', res.message);
    ['lc-patientName', 'lc-age', 'lc-gender', 'lc-mobile', 'lc-address', 'lc-reportDate', 'lc-remarks', 'lc-disease'].forEach(function (id) {
      document.getElementById(id).value = '';
    });
    setHtml('lc-testType', testTypeOptionsForDisease(''));
    showPage('labcases');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});

/* ---- Staff: Hospitals / Labs ---- */
var LABS_CACHE = [];
function loadLabs() {
  showLoader('Loading...');
  callServer('getLabSummary').then(function (rows) {
    hideLoader(); LABS_CACHE = rows || []; renderLabsTable();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function renderLabsTable() {
  var q = (document.getElementById('lab-search').value || '').toLowerCase();
  var rows = LABS_CACHE.filter(function (l) { return !q || (l.name + ' ' + l.userId).toLowerCase().indexOf(q) > -1; });
  var tbody = document.getElementById('labs-tbody');
  if (!rows.length) { tbody.innerHTML = '<tr class="empty-row"><td colspan="10">' + esc(t('labNoCases')) + '</td></tr>'; return; }
  tbody.innerHTML = rows.map(function (l) {
    var typeLabel = l.orgType === 'Laboratory' ? t('labTypeLab') : (l.orgType === 'Hospital' ? t('labTypeHospital') : '');
    var actions = '<button class="btn-icon" onclick="openLabCases(\'' + l.userId + '\')">' + esc(t('labCases')) + '</button>';
    if (l.canManage) {
      actions += ' <button class="btn-icon" onclick="openLabModal(\'' + l.userId + '\')">' + esc(t('btnEdit')) + '</button>' +
        ' <button class="btn-icon" onclick="toggleLabActive(\'' + l.userId + '\',' + !l.active + ')">' + (l.active ? 'Deactivate' : 'Activate') + '</button>';
    }
    return '<tr><td>' + esc(l.userId) + '</td><td>' + esc(l.name) + '</td><td>' + esc(typeLabel) + '</td><td>' + esc(l.mobile) + '</td>' +
      '<td><strong>' + l.total + '</strong></td><td>' + l.confirmed + '</td><td>' + l.untraced + '</td><td>' + l.pending + '</td>' +
      '<td>' + (l.active ? '<span class="pill pill-completed">Active</span>' : '<span class="pill pill-confirmed">Inactive</span>') + '</td>' +
      '<td>' + actions + '</td></tr>';
  }).join('');
}
document.getElementById('lab-search').addEventListener('input', renderLabsTable);

function openLabModal(userId) {
  var lab = userId ? LABS_CACHE.find(function (l) { return String(l.userId) === String(userId); }) : null;
  document.getElementById('lab-userId').value = lab ? lab.userId : '';
  document.getElementById('lab-modal-title').textContent = lab ? t('labModalEdit') : t('labModalAdd');
  document.getElementById('lab-name').value = lab ? lab.name : '';
  document.getElementById('lab-newUserId').value = lab ? lab.userId : '';
  document.getElementById('lab-newUserId').disabled = !!lab;   // the ID is fixed once created
  document.getElementById('lab-type').value = lab && lab.orgType ? lab.orgType : 'Hospital';
  document.getElementById('lab-mobile').value = lab ? lab.mobile : '';
  document.getElementById('lab-pin').value = '';
  document.getElementById('lab-pin-note').textContent = lab ? t('labPinEdit') : t('labPinNew');
  openModal('modal-lab');
}
document.getElementById('btn-add-lab').addEventListener('click', function () { openLabModal(null); });
document.getElementById('lab-genpin').addEventListener('click', function () {
  var n = new Uint32Array(1);
  (window.crypto || window.msCrypto).getRandomValues(n);
  document.getElementById('lab-pin').value = String(100000 + (n[0] % 900000));
});
document.getElementById('lab-save').addEventListener('click', function () {
  var id = val('lab-userId');
  var payload = { name: val('lab-name'), orgType: val('lab-type'), mobile: val('lab-mobile'), pin: val('lab-pin') };
  if (!id) payload.userId = val('lab-newUserId');
  showLoader('Saving...');
  var call = id ? callServer('updateLabAccount', id, payload) : callServer('saveLabAccount', payload);
  call.then(function (res) {
    hideLoader(); closeModal('modal-lab'); toast('success', res.message);
    if (!id) {
      document.getElementById('labcred-name').textContent = res.name;
      document.getElementById('labcred-userId').textContent = res.userId;
      document.getElementById('labcred-pin').textContent = payload.pin;
      openModal('modal-labcred');
    }
    loadLabs();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});
function toggleLabActive(userId, makeActive) {
  showLoader('Updating...');
  callServer('updateLabAccount', userId, { active: makeActive }).then(function (res) {
    hideLoader(); toast('success', res.message); loadLabs();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}
function openLabCases(userId) {
  var lab = LABS_CACHE.find(function (l) { return String(l.userId) === String(userId); });
  showLoader('Loading...');
  callServer('getLabCases', userId).then(function (rows) {
    hideLoader();
    document.getElementById('labcases-modal-title').textContent = t('labCasesBy').replace('{name}', lab ? lab.name : userId);
    rows = rows || [];
    var tbody = document.getElementById('labcases-modal-tbody');
    tbody.innerHTML = rows.length ? rows.map(function (r) {
      return '<tr><td>' + esc(r.Case_ID) + '</td><td>' + esc(r.Reporting_Date) + '</td><td>' + esc(r.Patient_Name) + '</td><td>' + esc(r.Disease) +
        '</td><td>' + esc(r.Ward || '-') + '</td><td>' + labStatusPill(r.labStatus, r.reason, r) + '</td></tr>';
    }).join('') : '<tr class="empty-row"><td colspan="6">' + esc(t('labNoCases')) + '</td></tr>';
    openModal('modal-labcases');
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
}

/* ============================================================
   MOBILE: label every table cell with its column heading so wide
   tables (6+ columns) can turn into stacked cards on phones.
   The CSS does the visual work; this only adds data-label attributes.
   ============================================================ */
function labelTables(root) {
  (root || document).querySelectorAll('.table-wrap table').forEach(function (table) {
    var heads = Array.prototype.map.call(table.querySelectorAll('thead th'), function (th) { return th.textContent.trim(); });
    if (heads.length < 6) { table.classList.remove('rcards'); return; }
    table.classList.add('rcards');
    table.querySelectorAll('tbody tr').forEach(function (tr) {
      if (tr.classList.contains('empty-row')) return;
      Array.prototype.forEach.call(tr.children, function (td, i) {
        if (heads[i] !== undefined) td.setAttribute('data-label', heads[i]);
      });
    });
  });
}
var __labelTimer = null;
new MutationObserver(function () {
  if (__labelTimer) return;
  __labelTimer = setTimeout(function () { __labelTimer = null; labelTables(document); }, 50);
}).observe(document.body, { childList: true, subtree: true });

/* ============================================================
   TRANSFER A CASE TO ANOTHER WARD (from the Confirm Case window)
   ============================================================ */
var CC_ORIG_WARD = '';
function wardOptionsAll_(current) {
  var names = [];
  (STATE.wards || []).forEach(function (w) {
    if (String(w.Active).toUpperCase() === 'TRUE' || w.Ward_Name === current) names.push(w.Ward_Name);
  });
  if (current && names.indexOf(current) === -1) names.unshift(current);
  return names.map(function (n) { return '<option value="' + esc(n) + '">' + esc(n) + '</option>'; }).join('');
}
function syncCcWardMode() {
  var transferring = !!val('cc-ward') && val('cc-ward') !== CC_ORIG_WARD;
  ['cc-status', 'cc-healthCentre'].forEach(function (id) {
    document.getElementById(id).closest('.field').style.display = transferring ? 'none' : 'flex';
  });
  if (transferring) document.getElementById('cc-area-wrap').style.display = 'none'; else syncCcAreaVisibility();
  syncCcExtras();
  var notice = document.getElementById('cc-transfer-notice');
  notice.style.display = transferring ? 'block' : 'none';
  notice.textContent = transferring ? t('transferNotice').replace('{ward}', val('cc-ward')) : '';
  document.getElementById('cc-save').textContent = transferring ? t('transferCase') : t('confirm');
}
document.getElementById('cc-ward').addEventListener('change', syncCcWardMode);

/* ============================================================
   COMPLETED CASES: EXPORT PDF (list as currently filtered)
   ============================================================ */
function getCompletedFiltered_() {
  var q = document.getElementById('completed-search').value.toLowerCase();
  var d = document.getElementById('completed-disease-filter').value;
  var from = document.getElementById('completed-fromDate').value;
  var to = document.getElementById('completed-toDate').value;
  return COMPLETED_CACHE.filter(function (r) {
    var matchQ = (r.Case_ID + r.Patient_Name + r.Mobile).toLowerCase().indexOf(q) > -1;
    var matchD = !d || r.Disease === d;
    var rDate = fmtDate(r.Reporting_Date);
    return matchQ && matchD && (!from || rDate >= from) && (!to || rDate <= to);
  });
}
function downloadBase64Pdf_(base64, fileName) {
  var byteChars = atob(base64);
  var byteNumbers = new Array(byteChars.length);
  for (var i = 0; i < byteChars.length; i++) byteNumbers[i] = byteChars.charCodeAt(i);
  var blob = new Blob([new Uint8Array(byteNumbers)], { type: 'application/pdf' });
  var link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = fileName;
  link.click();
}
document.getElementById('completed-export-pdf').addEventListener('click', function () {
  var btn = this;
  var rows = getCompletedFiltered_();
  if (!rows.length) { toast('error', 'No completed cases to export with the current filters.'); return; }
  var parts = [];
  var d = val('completed-disease-filter'), from = val('completed-fromDate'), to = val('completed-toDate'), q = val('completed-search').trim();
  if (d) parts.push('Disease: ' + d);
  if (from) parts.push('From: ' + from);
  if (to) parts.push('To: ' + to);
  if (q) parts.push('Search: ' + q);
  var original = btn.textContent;
  btn.textContent = t('generating');
  btn.disabled = true;
  callServer('exportCompletedCasesPdf', rows.map(function (r) { return r.Case_ID; }), parts.join('   |   ')).then(function (res) {
    btn.textContent = original; btn.disabled = false;
    downloadBase64Pdf_(res.base64, res.fileName);
  }).catch(function (err) {
    btn.textContent = original; btn.disabled = false;
    toast('error', errMsg(err));
  });
});

/* ============================================================
   CONTACT DETAILS + login help
   ============================================================ */
var CONTACT_EMAIL = 'biologist_rmc@yahoo.in';   // change here if the Admin's address ever changes
(function () {
  var l = document.getElementById('login-contact-link');
  l.textContent = CONTACT_EMAIL;
  l.href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('RMC-SCSS query');
})();
function loadContact() {
  var u = STATE.user || {};
  var body = ['User ID: ' + (u.userId || u.User_ID || ''), 'Name: ' + (u.name || ''), 'Role: ' + (u.role || ''), 'Ward: ' + (u.ward || ''),
              'App version: ' + APP_BUILD, '', 'My query:', ''].join('\n');
  var href = 'mailto:' + CONTACT_EMAIL + '?subject=' + encodeURIComponent('RMC-SCSS query') + '&body=' + encodeURIComponent(body);
  var link = document.getElementById('contact-email-link');
  link.textContent = CONTACT_EMAIL; link.href = href;
  document.getElementById('contact-mail-btn').href = href;
  document.getElementById('contact-version').textContent = APP_BUILD;
}

/* ============================================================
   HOSPITAL / LAB: only recent cases (report / test date within N days)
   ============================================================ */
function labMaxAgeDays_() { return (STATE.labMaxCaseAgeDays !== undefined && STATE.labMaxCaseAgeDays !== null) ? STATE.labMaxCaseAgeDays : 3; }
function localIso_(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
function setupLabNew() {
  var n = labMaxAgeDays_();
  var min = new Date(); min.setDate(min.getDate() - n);
  var el = document.getElementById('lc-reportDate');
  el.max = localIso_(new Date());
  el.min = localIso_(min);
  document.getElementById('lc-age-note').textContent = t('labAgeNote').replace('{days}', n);
}
function labReportDateError_(v) {
  if (!v) return t('labDateRequired');
  var n = labMaxAgeDays_();
  var min = new Date(); min.setDate(min.getDate() - n);
  if (v > localIso_(new Date())) return t('labDateFuture');
  if (v < localIso_(min)) return t('labDateTooOld').replace('{days}', n);
  return '';
}

/* ============================================================
   PHONE EXPERIENCE: bottom tabs (colour-coded), "More" sheet, profile menu
   ============================================================ */
var TAB_ICONS = {
  home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 7v6"/><circle cx="12" cy="16.5" r=".6" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  clipboard: '<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/>',
  chart: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
  file: '<path d="M7 3h7l4 4v14H7z"/><path d="M14 3v5h5M10 13h5M10 17h5"/>',
  hospital: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M12 9v8M8 13h8"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  more: '<circle cx="5" cy="12" r="1.6" fill="currentColor"/><circle cx="12" cy="12" r="1.6" fill="currentColor"/><circle cx="19" cy="12" r="1.6" fill="currentColor"/>'
};
var TAB_META = {
  home: ['home', '#123a63', 'tabHome'], newcase: ['plus', '#0e7c86', 'tabNew'], unknown: ['alert', '#e08e0b', 'tabUnknown'],
  pending: ['clock', '#c0392b', 'tabPending'], myinvestigation: ['clipboard', '#0e7c86', 'tabInvest'], completed: ['check', '#1f8a4c', 'tabCompleted'],
  dashboard: ['chart', '#2f6fed', 'tabDashboard'], reports: ['file', '#6b46c1', 'tabReports'], labs: ['hospital', '#0b7285', 'tabLabs'],
  settings: ['gear', '#5b6b7f', 'tabSettings'], contact: ['mail', '#5b6b7f', 'tabContact'], labcases: ['list', '#1f8a4c', 'tabMyCases'], labnew: ['plus', '#0e7c86', 'tabSubmit']
};
var TAB_PRIMARY = {
  'Admin': ['home', 'newcase', 'unknown', 'pending'], 'Malaria Inspector': ['home', 'unknown', 'pending', 'myinvestigation'],
  'Supervisor': ['home', 'unknown', 'pending', 'myinvestigation'], 'Hospital/Lab': ['labcases', 'labnew', 'contact']
};
var MORE_PAGES_ = [];
function tabSvg_(name) { return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (TAB_ICONS[name] || '') + '</svg>'; }
function tabStyle_(color) { return '--tab:' + color + ';--tabbg:' + color + '1a;'; }
function setMoreOpen_(open) { var s = document.getElementById('more-sheet'); if (s) s.classList.toggle('open', !!open); }
function buildBottomNav_(items) {
  var bar = document.getElementById('bottomnav'), list = document.getElementById('more-list');
  if (!bar || !list) return;
  var keys = items.map(function (i) { return i[0]; });
  var primary = (TAB_PRIMARY[STATE.user.role] || TAB_PRIMARY.Supervisor).filter(function (k) { return keys.indexOf(k) > -1; });
  var rest = items.filter(function (i) { return primary.indexOf(i[0]) === -1; });
  MORE_PAGES_ = rest.map(function (i) { return i[0]; });
  bar.innerHTML = '';
  primary.forEach(function (k) {
    var meta = TAB_META[k] || ['list', '#5b6b7f', k], b = document.createElement('button');
    b.dataset.page = k; b.setAttribute('style', tabStyle_(meta[1]));
    b.innerHTML = tabSvg_(meta[0]) + '<span>' + esc(t(meta[2])) + '</span>';
    b.onclick = function () { showPage(k); };
    bar.appendChild(b);
  });
  list.innerHTML = '';
  if (rest.length) {
    var more = document.createElement('button');
    more.dataset.page = '__more'; more.setAttribute('style', tabStyle_('#5b6b7f'));
    more.innerHTML = tabSvg_('more') + '<span>' + esc(t('tabMore')) + '</span>';
    more.onclick = function () { setMoreOpen_(true); };
    bar.appendChild(more);
    rest.forEach(function (i) {
      var meta = TAB_META[i[0]] || ['list', '#5b6b7f', i[1]], b = document.createElement('button');
      b.dataset.page = i[0]; b.setAttribute('style', tabStyle_(meta[1]));
      b.innerHTML = '<span class="ico">' + tabSvg_(meta[0]) + '</span><span>' + esc(t(i[1])) + '</span>';
      b.onclick = function () { setMoreOpen_(false); showPage(i[0]); };
      list.appendChild(b);
    });
  }
}
function syncBottomNav_(pageId) {
  var bar = document.getElementById('bottomnav'); if (!bar) return;
  setMoreOpen_(false);
  var hit = false;
  bar.querySelectorAll('button').forEach(function (b) { var on = b.dataset.page === pageId; b.classList.toggle('active', on); if (on) hit = true; });
  var more = bar.querySelector('button[data-page="__more"]');
  if (more && !hit && MORE_PAGES_.indexOf(pageId) > -1) more.classList.add('active');
  document.querySelectorAll('#more-list button').forEach(function (b) { b.classList.toggle('active', b.dataset.page === pageId); });
  if (window.matchMedia && window.matchMedia('(max-width:720px)').matches) window.scrollTo(0, 0);
}
/** "Ward-01, Ward-02" for a few wards, "18 wards" when there are many (keeps the header and Home tidy). */
function wardSummary_(u) {
  var list = (u.wards && u.wards.length) ? u.wards : (u.ward ? String(u.ward).split(',').map(function (w) { return w.trim(); }).filter(Boolean) : []);
  return list.length > 4 ? (list.length + ' ' + t('wardsWord')) : list.join(', ');
}
document.getElementById('more-sheet').addEventListener('click', function (e) { if (e.target.classList.contains('more-backdrop')) setMoreOpen_(false); });
document.getElementById('hdr-avatar').addEventListener('click', function (e) {
  if (window.matchMedia && window.matchMedia('(max-width:720px)').matches) { e.stopPropagation(); document.getElementById('user-menu').classList.toggle('open'); }
});
document.addEventListener('click', function (e) {
  var m = document.getElementById('user-menu');
  if (m && m.classList.contains('open') && !m.contains(e.target)) m.classList.remove('open');
});
['btn-changepin', 'btn-logout'].forEach(function (id) {
  document.getElementById(id).addEventListener('click', function () { document.getElementById('user-menu').classList.remove('open'); });
});

/* ============================================================
   UPDATE A FINISHED INVESTIGATION  +  REASONS FOR CLOSED CASES
   ============================================================ */
var INV_RETURN = 'myinv';
var NF_REASON_KEYS = {
  'Incomplete address': 'nfr_address', 'Mobile number wrong': 'nfr_wrongMobile', 'Call not received': 'nfr_noAnswer',
  'Mobile switched off / not reachable': 'nfr_switchedOff', 'House locked / patient not at address': 'nfr_locked',
  'Patient shifted - new address unknown': 'nfr_shifted', 'Other': 'nfr_otherShort'
};
function reasonLabel_(v) { var k = NF_REASON_KEYS[v]; return k ? t(k) : (v || ''); }
function closureNoteHtml_(r) {
  var lines = [];
  if (r.Closure_Reason) lines.push(reasonLabel_(r.Closure_Reason));
  if (r.Out_City_Address) lines.push(t('outAddress') + ': ' + r.Out_City_Address);
  if (r.Out_City_Stay) lines.push(t('outStay') + ': ' + r.Out_City_Stay);
  if (r.Out_City_Info) lines.push(t('outInfo') + ': ' + r.Out_City_Info);
  return lines.length ? '<div class="footnote" style="margin:3px 0 0;">' + lines.map(esc).join('<br>') + '</div>' : '';
}
function canUpdateInvestigation_(r) {
  return (STATE.user.role === 'Supervisor' || STATE.user.role === 'Malaria Inspector') && r.Case_Status === 'Case Confirmed';
}
function updateButtonHtml_(r) {
  return canUpdateInvestigation_(r) ? ' <button class="btn-icon" onclick="startInvestigationUi(\'' + r.Case_ID + '\', \'completed\')">\u270F\uFE0F ' + esc(t('btnUpdate')) + '</button>' : '';
}
function setInvUpdateMode_(res) {
  var upd = !!res.isUpdate;
  document.querySelector('#modal-investigation .modal-header h3').textContent = upd ? t('updateInvestigation') : t('caseInvestigation');
  document.getElementById('inv-save').textContent = upd ? t('updateInvestigation') : t('saveInvestigation');
  var line = document.getElementById('inv-last-updated');
  if (res.lastUpdatedText) {
    line.textContent = res.updatedByName
      ? t('invLastUpdatedBy').replace('{when}', res.lastUpdatedText).replace('{name}', res.updatedByName)
      : t('invLastUpdated').replace('{when}', res.lastUpdatedText);
    line.style.display = 'block';
  } else { line.style.display = 'none'; line.textContent = ''; }
}
function syncCcExtras() {
  var transferring = !!val('cc-ward') && val('cc-ward') !== CC_ORIG_WARD;
  var s = val('cc-status');
  document.getElementById('cc-nf-wrap').style.display = (!transferring && s === 'Patient Not Found') ? 'flex' : 'none';
  document.getElementById('cc-out-wrap').style.display = (!transferring && s === 'Out Of City') ? 'block' : 'none';
}
document.getElementById('cc-status').addEventListener('change', syncCcExtras);

/* ============================================================
   WRONG CLAIM: send a pending case back to Unknown Cases
   ============================================================ */
var WC_CASE_ID = '';
function openWrongClaimModal(caseId) {
  var c = PENDING_CACHE.find(function (r) { return String(r.Case_ID) === String(caseId); });
  if (!c) return;
  WC_CASE_ID = caseId;
  document.getElementById('wc-note').value = '';
  document.getElementById('wc-case-info').innerHTML =
    infoRow('Case ID', c.Case_ID) + infoRow('Patient', c.Patient_Name) + infoRow('Disease', c.Disease) + infoRow('Address', c.Address) + infoRow('Ward', c.Ward);
  openModal('modal-wrongclaim');
}
document.getElementById('wc-confirm').addEventListener('click', function () {
  showLoader('Saving...');
  callServer('releaseClaim', WC_CASE_ID, { note: val('wc-note') }).then(function (res) {
    hideLoader(); closeModal('modal-wrongclaim'); toast('success', res.message);
    markSeen_(WC_CASE_ID);          // my own wrong-claim must not alert me about the case I just sent back
    loadPendingCases();
  }).catch(function (err) { hideLoader(); toast('error', errMsg(err)); });
});

/* ============================================================
   NEW-CASE ALERTS: red count badges, banner, vibration, sound, phone notification
   ------------------------------------------------------------
   Every minute the app asks the server one light question ("what is waiting for me?").
   Alerts never contain a patient's name or number.
   ============================================================ */
var ALERT_INTERVAL_MS = 60000;           // normal gap between checks
var ALERT_FULL_EVERY_MS = 600000;        // every 10 minutes ask for the full answer, not just "has anything changed?"
var ALERT_IDLE_AFTER_MS = 600000;        // nobody touched the screen for 10 minutes: check less often
var ALERT_HIDDEN_GRACE_MS = 600000;      // app in the background: keep checking for 10 minutes, then pause until it is opened again
var ALERT = { running: false, timer: null, seen: null, busy: false, stamp: '', lastFull: 0, unchanged: 0, lastActive: Date.now(), hiddenSince: 0,
              counts: { unknown: 0, pending: 0, myinv: 0 }, hideTimer: null, ctx: null };
var BASE_TITLE = document.title;
var BADGE_PAGES = { unknown: 'unknown', pending: 'pending', myinv: 'myinvestigation' };
var ALERT_WRITES = ['claimCase', 'releaseClaim', 'confirmCase', 'transferCase', 'saveInvestigation', 'saveNewCase', 'updateCase'];

function alertsOn_() { try { return localStorage.getItem('rmcAlerts') !== 'off'; } catch (e) { return true; } }
function seenKey_() { return 'rmcSeenUnknown:' + (STATE.user && STATE.user.userId); }
function loadSeen_() { try { var s = JSON.parse(localStorage.getItem(seenKey_()) || 'null'); return Array.isArray(s) ? s : null; } catch (e) { return null; } }
function saveSeen_(ids) { try { localStorage.setItem(seenKey_(), JSON.stringify(ids)); } catch (e) { /* private mode */ } }
function markSeen_(id) {
  id = String(id);
  if (ALERT.seen && ALERT.seen.indexOf(id) === -1) { ALERT.seen.push(id); saveSeen_(ALERT.seen); }
}
function anyModalOpen_() { return !!document.querySelector('.modal-overlay.active'); }

function startAlerts_() {
  stopAlerts_();
  if (['Admin', 'Supervisor', 'Malaria Inspector'].indexOf(STATE.user.role) === -1) return;
  ALERT.seen = loadSeen_();                     // what this person had seen last time (null on a very first visit: just learn, no alert)
  ALERT.running = true; ALERT.stamp = ''; ALERT.unchanged = 0; ALERT.lastActive = Date.now(); ALERT.hiddenSince = 0;
  var pre = STATE.prefetchedAlerts; STATE.prefetchedAlerts = null;
  if (pre) { ALERT.stamp = pre.stamp || ''; ALERT.lastFull = Date.now(); applyAlerts_(pre); scheduleAlertPoll_(); }   // already delivered with the start-up request
  else pollAlerts_(true);
  openPageFromUrl_();
}
function stopAlerts_() { ALERT.running = false; if (ALERT.timer) clearTimeout(ALERT.timer); ALERT.timer = null; }
/** How long to wait before the next check: gentler when nothing is happening, when idle, or in the background; slightly randomised. */
function alertDelay_() {
  var d = ALERT_INTERVAL_MS;
  if (ALERT.unchanged >= 5) d = ALERT_INTERVAL_MS * 2;
  if (Date.now() - ALERT.lastActive > ALERT_IDLE_AFTER_MS) d = Math.max(d, ALERT_INTERVAL_MS * 3);
  if (document.visibilityState === 'hidden') d = Math.max(d, ALERT_INTERVAL_MS * 2);
  return Math.round(d * (0.85 + Math.random() * 0.3));
}
function scheduleAlertPoll_() {
  if (ALERT.timer) clearTimeout(ALERT.timer);
  ALERT.timer = null;
  if (!ALERT.running) return;
  if (document.visibilityState === 'hidden' && ALERT.hiddenSince && Date.now() - ALERT.hiddenSince > ALERT_HIDDEN_GRACE_MS) return;   // paused; resumes when the app is opened
  ALERT.timer = setTimeout(function () { pollAlerts_(false); }, alertDelay_());
}
function pollAlerts_(forceFull) {
  if (ALERT.busy) return;
  ALERT.busy = true;
  var full = !!forceFull || !ALERT.stamp || (Date.now() - ALERT.lastFull > ALERT_FULL_EVERY_MS);
  callServer('getAlertCounts', full ? '' : ALERT.stamp).then(function (res) {
    if (res.same) { ALERT.unchanged++; return; }
    ALERT.unchanged = 0; ALERT.stamp = res.stamp || '';
    if (full) ALERT.lastFull = Date.now();
    applyAlerts_(res);
  }).catch(function () { ALERT.unchanged++; /* stay quiet - the next check will try again */ })
    .then(function () { ALERT.busy = false; scheduleAlertPoll_(); });
}
function applyAlerts_(res) {
  ALERT.counts = { unknown: res.unknown || 0, pending: res.pending || 0, myinv: res.myinv || 0 };
  renderAlertBadges_();
  if (STATE.currentPage === 'home') renderHomeCards_({ unknownCases: ALERT.counts.unknown, pendingCase: ALERT.counts.pending, confirmCase: ALERT.counts.myinv });
  var ids = res.unknownIds || [];
  var fresh = ALERT.seen ? ids.filter(function (id) { return ALERT.seen.indexOf(id) === -1; }) : [];
  ALERT.seen = ids; saveSeen_(ids);
  if (fresh.length) {
    if (alertsOn_()) announceNew_(fresh, res.latest || []);
    if (STATE.currentPage === 'unknown' && !anyModalOpen_()) loadUnknownCases();
  }
}
function renderAlertBadges_() {
  Object.keys(BADGE_PAGES).forEach(function (k) {
    var n = ALERT.counts[k] || 0, page = BADGE_PAGES[k];
    document.querySelectorAll('#mainnav button[data-page="' + page + '"], #bottomnav button[data-page="' + page + '"]').forEach(function (b) {
      var el = b.querySelector('.nbadge');
      if (!n) { if (el) el.remove(); return; }
      if (!el) { el = document.createElement('i'); el.className = 'nbadge'; b.appendChild(el); }
      el.textContent = n > 99 ? '99+' : String(n);
    });
  });
  var u = ALERT.counts.unknown || 0;
  document.title = (u ? '(' + u + ') ' : '') + BASE_TITLE;
  try { if (u && navigator.setAppBadge) navigator.setAppBadge(u); else if (navigator.clearAppBadge) navigator.clearAppBadge(); } catch (e) { /* not supported */ }
}
function announceNew_(fresh, latest) {
  var info = latest.filter(function (l) { return fresh.indexOf(l.id) > -1; }).slice(0, 3)
    .map(function (l) { return [l.disease, l.source].filter(Boolean).join(' - '); }).filter(Boolean).join('; ');
  var text = t('alertNewUnknown').replace('{n}', fresh.length) + (info ? ' (' + info + ')' : '');
  showAlertBanner_(text);
  try { if (navigator.vibrate) navigator.vibrate([200, 100, 200]); } catch (e) { /* not supported */ }
  beep_();
  if (document.visibilityState === 'hidden') phoneNotify_(text);
}
function showAlertBanner_(text) {
  var b = document.getElementById('alert-banner');
  document.getElementById('alert-text').textContent = text;
  b.style.display = 'flex';
  if (ALERT.hideTimer) clearTimeout(ALERT.hideTimer);
  ALERT.hideTimer = setTimeout(hideAlertBanner_, 20000);
}
function hideAlertBanner_() { document.getElementById('alert-banner').style.display = 'none'; }
function beep_() {
  try {
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    var c = ALERT.ctx || (ALERT.ctx = new AC()), o = c.createOscillator(), g = c.createGain();
    o.type = 'sine'; o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, c.currentTime); g.gain.exponentialRampToValueAtTime(0.25, c.currentTime + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.5);
    o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.55);
  } catch (e) { /* sound is optional */ }
}
function phoneNotify_(text) {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  var opts = { body: text, tag: 'rmc-unknown', renotify: true, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', data: { page: 'unknown' } };
  try {
    if (navigator.serviceWorker && navigator.serviceWorker.ready) navigator.serviceWorker.ready.then(function (reg) { reg.showNotification(t('alertTitle'), opts); });
    else new Notification(t('alertTitle'), opts);
  } catch (e) { /* ignore */ }
}
function openPageFromUrl_() {
  var m = /[?&]page=([a-z]+)/.exec(location.search || '');
  if (m && ['unknown', 'pending', 'myinvestigation'].indexOf(m[1]) > -1) showPage(m[1]);
}
/** The profile-menu switches: alerts on/off, and (website only) ask for phone-notification permission. */
function refreshAlertMenu_() {
  var a = document.getElementById('btn-alerts'), n = document.getElementById('btn-notify');
  if (!a || !n) return;
  var staff = STATE.user && ['Admin', 'Supervisor', 'Malaria Inspector'].indexOf(STATE.user.role) > -1;
  a.style.display = staff ? '' : 'none';
  a.textContent = (alertsOn_() ? '\uD83D\uDD14 ' + t('alertsOn') : '\uD83D\uDD15 ' + t('alertsOff'));
  var em = document.getElementById('btn-emailalerts');
  if (em) { em.style.display = staff ? '' : 'none'; em.textContent = '\u2709\uFE0F ' + (STATE.user && STATE.user.emailAlerts ? t('emailAlertsOn') : t('emailAlertsOff')); }
  var web = typeof window.RMC_API_URL !== 'undefined' && typeof Notification !== 'undefined';
  if (!staff || !web || Notification.permission === 'granted') { n.style.display = 'none'; return; }
  n.style.display = '';
  n.disabled = Notification.permission === 'denied';
  n.textContent = Notification.permission === 'denied' ? t('notifyBlocked') : t('notifyEnable');
}
document.getElementById('btn-alerts').addEventListener('click', function () {
  try { localStorage.setItem('rmcAlerts', alertsOn_() ? 'off' : 'on'); } catch (e) { /* ignore */ }
  refreshAlertMenu_();
});
document.getElementById('btn-notify').addEventListener('click', function () {
  if (typeof Notification === 'undefined') return;
  Notification.requestPermission().then(function () { refreshAlertMenu_(); });
});
document.getElementById('alert-view').addEventListener('click', function () { hideAlertBanner_(); showPage('unknown'); });
document.getElementById('alert-close').addEventListener('click', hideAlertBanner_);
document.addEventListener('visibilitychange', function () {
  if (document.visibilityState === 'hidden') { ALERT.hiddenSince = Date.now(); return; }
  ALERT.hiddenSince = 0; ALERT.lastActive = Date.now();
  if (ALERT.running) { if (ALERT.timer) clearTimeout(ALERT.timer); pollAlerts_(false); }
});
['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) { document.addEventListener(ev, function () { ALERT.lastActive = Date.now(); }, { passive: true }); });
document.getElementById('btn-emailalerts').addEventListener('click', function () {
  var want = !(STATE.user && STATE.user.emailAlerts);
  callServer('setMyEmailAlerts', want).then(function (res) { STATE.user.emailAlerts = !!res.emailAlerts; refreshAlertMenu_(); toast('success', res.message); })
    .catch(function (err) { toast('error', errMsg(err)); });
});
// after anything that changes the lists, refresh the badges a moment later (so a number never lags behind what you just did)
(function () {
  var original = callServer;
  callServer = function (fn) {
    var p = original.apply(this, arguments);
    if (ALERT_WRITES.indexOf(fn) > -1 && ALERT.running) p.then(function () { setTimeout(function () { pollAlerts_(false); }, 800); }, function () {});
    return p;
  };
})();


/* ============================================================
   WEBSITE EXTRAS: works offline as a shell, installs like an app
   ============================================================ */
if ('serviceWorker' in navigator) {
  window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () { /* optional */ }); });
}
if ('serviceWorker' in navigator) {   // a tap on a phone notification asks the open app to show that page
  navigator.serviceWorker.addEventListener('message', function (e) { if (e.data && e.data.type === 'open-page' && STATE.user) showPage(e.data.page); });
}
var __installEvt = null;
window.addEventListener('beforeinstallprompt', function (e) {
  e.preventDefault(); __installEvt = e;
  var b = document.getElementById('btn-install'); if (b) b.style.display = 'block';
});
document.getElementById('btn-install').addEventListener('click', function () {
  if (!__installEvt) return;
  __installEvt.prompt();
  __installEvt.userChoice.then(function () { __installEvt = null; document.getElementById('btn-install').style.display = 'none'; });
});
window.addEventListener('appinstalled', function () { var b = document.getElementById('btn-install'); if (b) b.style.display = 'none'; });
(function () {   // iPhone / iPad have no install button: show a one-line hint (not when already installed)
  var ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || navigator.standalone;
  if (ios && !standalone) { var h = document.getElementById('ios-hint'); if (h) h.style.display = 'block'; }
})();
