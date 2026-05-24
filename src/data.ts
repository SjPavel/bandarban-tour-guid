import { Spot, RouteSegment, GuidePDFInfo, TourPlan } from './types';

export const SPOTS: Spot[] = [
  // Hubs
  {
    id: 'dhaka',
    nameBangla: 'ঢাকা (Starting Point)',
    nameEnglish: 'Dhaka',
    type: 'town',
    coordinates: { lat: 23.8103, lng: 90.4125 },
    distanceFromSadarKm: '০ (শুরু)',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বাংলাদেশের রাজধানী। এখান থেকে সরাসরি বান্দরবানের জন্য বিলাসবহুল এসি ও নন-এসি বাস রাত ও দিনে নিয়মিত ছেড়ে যায়।',
    transportBangla: 'সরাসরি বাস যেমন: হানিফ, শ্যামলী, সেন্টমার্টিন, ইউনিক, এস আলম।'
    , permitRequired: false
  },
  {
    id: 'mymensingh',
    nameBangla: 'ময়মনসিংহ (Starting Point)',
    nameEnglish: 'Mymensingh',
    type: 'town',
    coordinates: { lat: 24.7471, lng: 90.4203 },
    distanceFromSadarKm: '০ (শুরু)',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'ময়মনসিংহ বিভাগীয় সদর। এখান থেকে ট্রেন বা বাসে ঢাকা এসে অথবা চট্টগ্রাম হয়ে বান্দরবান যাতায়াত করা যায়।',
    transportBangla: 'বাস অথবা ট্রেন হয়ে ঢাকা',
    permitRequired: false
  },
  {
    id: 'sylhet',
    nameBangla: 'সিলেট (Starting Point)',
    nameEnglish: 'Sylhet',
    type: 'town',
    coordinates: { lat: 24.8949, lng: 91.8687 },
    distanceFromSadarKm: '৫৮০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'চায়ের দেশ সিলেট বিভাগীয় সদর। জাফলং ও লালাখালের জন্য বিখ্যাত। এখান থেকে ট্রেন বা বাসে ঢাকা হয়ে সড়ক পথে বান্দরবান আসা যায়।',
    transportBangla: 'বাস বা ট্রেন হয়ে ঢাকা বা চট্টগ্রাম',
    permitRequired: false
  },
  {
    id: 'rajshahi',
    nameBangla: 'রাজশাহী (Starting Point)',
    nameEnglish: 'Rajshahi',
    type: 'town',
    coordinates: { lat: 24.3745, lng: 88.6042 },
    distanceFromSadarKm: '৫৯০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'রেশম ও আমের শহর রাজশাহী বিভাগীয় সদর।দ্ভিদ ও শিক্ষা নগরী। এখান থেকে সরাসরি ঢাকা হয়ে বান্দরবান এর বাস পাওয়া যায়।',
    transportBangla: 'বাস অথবা সিল্কসিটি ট্রেন হয়ে ঢাকা',
    permitRequired: false
  },
  {
    id: 'khulna',
    nameBangla: 'খুলনা (Starting Point)',
    nameEnglish: 'Khulna',
    type: 'town',
    coordinates: { lat: 22.8456, lng: 89.5403 },
    distanceFromSadarKm: '৪৫০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'সুন্দরবনের প্রবেশদ্বার শিল্পনগরী খুলনা বিভাগীয় সদর। এখান থেকে সরাসরি বাসে অথবা ঢাকা হয়ে বান্দরবান যাতায়াত করা যায়।',
    transportBangla: 'সরাসরি বাস বা ট্রেন হয়ে ঢাকা',
    permitRequired: false
  },
  {
    id: 'barisal',
    nameBangla: 'বরিশাল (Starting Point)',
    nameEnglish: 'Barisal',
    type: 'town',
    coordinates: { lat: 22.7010, lng: 90.3535 },
    distanceFromSadarKm: '৪১০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'ধান-নদী-খাল খ্যাত শস্যভাণ্ডার বরিশাল বিভাগীয় সদর। পদ্মা সেতু পাড়ি দিয়ে বা লঞ্চে ঢাকা-চট্টগ্রাম হয়ে বান্দরবান আসা যায়।',
    transportBangla: 'বাস অথবা ঢাকা হয়ে নৌপথ',
    permitRequired: false
  },
  {
    id: 'rangpur',
    nameBangla: 'রংপুর (Starting Point)',
    nameEnglish: 'Rangpur',
    type: 'town',
    coordinates: { lat: 25.7508, lng: 89.2467 },
    distanceFromSadarKm: '৬৭০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'উত্তরবঙ্গের ঐতিহ্যবাহী রংপুর বিভাগীয় সদর শহর। এখান থেকে সরাসরি ঢাকা হয়ে বাস বা ট্রেনযোগে বান্দরবান আসা যায়।',
    transportBangla: 'বাস অথবা ট্রেন হয়ে ঢাকা',
    permitRequired: false
  },
  {
    id: 'coxsbazar',
    nameBangla: 'কক্সবাজার (Starting Point)',
    nameEnglish: 'Coxs Bazar',
    type: 'town',
    coordinates: { lat: 21.4272, lng: 91.9701 },
    distanceFromSadarKm: '১১৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বিশ্বের দীর্ঘতম অবিচ্ছিন্ন প্রাকৃতিক বালুকাময় সমুদ্র সৈকত। কক্সবাজার থেকে বান্দরবান সদরের সরাসরি চমৎকার বাস সার্ভিস চালু আছে।',
    transportBangla: 'সরাসরি বাস (পূর্বাণী বা লোকাল)',
    permitRequired: false
  },
  {
    id: 'rangamati',
    nameBangla: 'রাঙ্গামাটি (Starting Point)',
    nameEnglish: 'Rangamati',
    type: 'town',
    coordinates: { lat: 22.6513, lng: 92.1791 },
    distanceFromSadarKm: '৮৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কাপ্তাই হ্রদ ঘেরা অপরূপ পার্বত্য জেলা। রাঙ্গামাটি হতে সরাসরি রাঙ্গামাটি-বান্দরবান সংযোগ সড়ক দিয়ে জিপ বা বাসে বান্দরবান সদরে আসা যায়।',
    transportBangla: 'পাহাড়ি সংযোগ বাস / চাদের গাড়ি',
    permitRequired: false
  },
  {
    id: 'khagrachhari',
    nameBangla: 'খাগড়াছড়ি (Starting Point)',
    nameEnglish: 'Khagrachhari',
    type: 'town',
    coordinates: { lat: 23.1119, lng: 91.9790 },
    distanceFromSadarKm: '১৩৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'আলুটিলা রহস্যময় গুহা ও সাজেক ভ্যালির মূল তোরণ পার্বত্য জেলা খাগড়াছড়ি। এখান থেকে শান্ত পাহাড়ি বাসে সরাসরি বান্দরবান যাওয়া যায়।',
    transportBangla: 'সরাসরি পার্বত্য বাস',
    permitRequired: false
  },
  {
    id: 'chittagong',
    nameBangla: 'চট্টগ্রাম (ট্রানজিট পয়েন্ট)',
    nameEnglish: 'Chittagong',
    type: 'town',
    coordinates: { lat: 22.3569, lng: 91.7832 },
    distanceFromSadarKm: '৯২ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বান্দরবানের প্রধান বিমান ও রেল ট্রানজিট জোন। চট্টগ্রামের বহদ্দারহাট বাস টার্মিনাল থেকে পূরবী বা পূর্বাণী বাসে সরাসরি বান্দরবান সদরে আসা যায় (ভাড়া ১৪০-২৭০ টাকা)।',
    transportBangla: 'বাস (১ ঘণ্টার পর পর)'
    , permitRequired: false
  },
  {
    id: 'sadar',
    nameBangla: 'বান্দরবান সদর শহর',
    nameEnglish: 'Bandarban Sadar',
    type: 'town',
    coordinates: { lat: 22.1950, lng: 92.2183 },
    distanceFromSadarKm: '০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বান্দরবান পার্বত্য জেলার কেন্দ্রবিন্দু। এখান থেকেই নীলাচল, মেঘলা, স্বর্ণমন্দির ও অন্যান্য রুটে যাওয়ার চাদের গাড়ি বা সিএনজি পাওয়া যায়। এখানে রয়েছে সব ভালো মানের হোটেল ও রেস্টুরেন্ট।',
    transportBangla: 'ঢাকা থেকে সরাসরি বাস'
    , permitRequired: false
  },

  // Sadar Area Attractions
  {
    id: 'nilachal',
    nameBangla: 'নীলাচল',
    nameEnglish: 'Nilachal',
    type: 'hill',
    coordinates: { lat: 22.1643, lng: 92.2031 },
    distanceFromSadarKm: '৫ কি.মি.',
    elevationFeet: '১৬০০ ফুট',
    entryFeeBangla: '৫০ টাকা',
    descriptionBangla: 'বান্দরবান শহরের সবচেয়ে কাছের পাহাড়চূড়া। মেঘ ও সাঙ্গু নদীর প্যানোরামিক দৃশ্য দেখা যায়। সূর্যাস্ত দেখার জন্য আদর্শ স্থান। ফ্যামিলি ট্যুরের জন্য এটি অত্যন্ত চমৎকার রিসোর্ট ও দোলনা সুবিধা সমৃদ্ধ।',
    transportBangla: 'সিএনজি (১৫০-২০০ টাকা), চাঁদের গাড়ি (৪০০-৬০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'meghla',
    nameBangla: 'মেঘলা পর্যটন কমপ্লেক্স',
    nameEnglish: 'Meghla',
    type: 'lake',
    coordinates: { lat: 22.2114, lng: 92.1953 },
    distanceFromSadarKm: '৪ কি.মি.',
    entryFeeBangla: '৩০ টাকা',
    descriptionBangla: 'একটি কৃত্রিম হ্রদ, ঝুলন্ত সেতু, ক্যাবল কার, বোট রাইডিং ও ছোট চিড়িয়াখানা সমৃদ্ধ বিনোদন কেন্দ্র। পরিবার, শিশু ও বয়স্কদের জন্য এটি অত্যন্ত শান্ত এবং উপভোগ্য জায়গা।',
    transportBangla: 'সিএনজি (১০০-১৫০ টাকা), চাঁদের গাড়ি (৩০০-৫০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'goldentemple',
    nameBangla: 'স্বর্ণমন্দির (বুদ্ধ ধাতু জাদি)',
    nameEnglish: 'Golden Temple',
    type: 'cultural',
    coordinates: { lat: 22.2239, lng: 92.2192 },
    distanceFromSadarKm: '৪ কি.মি. (বালাঘাটা)',
    entryFeeBangla: '৩০ টাকা',
    descriptionBangla: 'বাংলাদেশের সর্ববৃহৎ বৌদ্ধ মন্দির। সোনালী রঙের অপূর্ব মায়ানমার ধাঁচের স্থাপত্যশৈলী। পাহাড়ি টিলার উপর অবস্থিত শান্ত পরিবেশ। শালীন পোশাক পরিধান করে যাওয়া আবশ্যক।',
    transportBangla: 'সিএনজি (১০০-১৫০ টাকা), চাঁদের গাড়ি (৩০০-৫০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'shailopropat',
    nameBangla: 'শৈলপ্রপাত ঝরনা',
    nameEnglish: 'Shailopropat Waterfall',
    type: 'waterfall',
    coordinates: { lat: 22.1558, lng: 92.2235 },
    distanceFromSadarKm: '৮ কি.মি.',
    entryFeeBangla: '৩০ টাকা',
    descriptionBangla: 'বান্দরবানের সবচেয়ে জনপ্রিয় ও সহজে বোধগম্য পানির ঝরনা। এটি থানচি রোডে অবস্থিত। পাশে একটি সুন্দর বম উপজাতিদের গ্রাম রয়েছে, যেখানে ঐতিহ্যবাহী হস্তশিল্প কেনা যায়।',
    transportBangla: 'চাঁদের গাড়ি (৪০০-৬০০ টাকা), সিএনজি (১৫০-২০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'milonchori',
    nameBangla: 'মিলনছড়ি ভিউপয়েন্ট',
    nameEnglish: 'Milonchori',
    type: 'hill',
    coordinates: { lat: 22.1481, lng: 92.2289 },
    distanceFromSadarKm: '১২ কি.মি.',
    entryFeeBangla: '২০ টাকা',
    descriptionBangla: 'নীল গিরি যাওয়ার পথে অবস্থিত একটি মনোরম পাহাড় চূড়া ও ভিউপয়েন্ট। এখান থেকে সাঙ্গু নদীর সর্পিলাকার এঁকেবেঁকে চলা রূপটি অসাধারণ দেখায়। ভ্রমণের শুরুতে ফটোশুট ও ভিউ উপভোগের ভালো জায়গা।',
    transportBangla: 'চাঁদের গাড়ি বা সিএনজি',
    permitRequired: false
  },
  {
    id: 'prantik_lake',
    nameBangla: 'প্রান্তিক লেক',
    nameEnglish: 'Prantik Lake',
    type: 'lake',
    coordinates: { lat: 22.1812, lng: 92.1450 },
    distanceFromSadarKm: '১৬ কি.মি. (হলুদিয়া)',
    entryFeeBangla: '২০ টাকা',
    descriptionBangla: 'শান্ত, নিবিড় ও সবুজ পাহাড়ে ঘেরা একটি প্রাকৃতিক কৃত্রিম হ্রদ। এখানে বোট রাইডিং, বড়শি দিয়ে মাছ ধরার বিশেষ সুবিধা রয়েছে। চিম্বুক রোডের আগে হলুদিয়া এলাকায় এর অবস্থান।',
    transportBangla: 'চাঁদের গাড়ি (৬-৮০০ টাকা), সিএনজি',
    permitRequired: false
  },
  {
    id: 'chimbuk',
    nameBangla: 'চিম্বুক পাহাড়',
    nameEnglish: 'Chimbuk Hill',
    type: 'hill',
    coordinates: { lat: 22.0833, lng: 92.2500 },
    distanceFromSadarKm: '২৬ কি.মি.',
    elevationFeet: '২৫০০ ফুট',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বাংলার দার্জিলিং হিসেবে খ্যাত। বাংলাদেশের অন্যতম উঁচু সড়ক ও পাহাড়চূড়া। মেঘের ভেলা ও নিচের আদিবাসী গ্রামগুলোর অপরূপ দৃশ্য দেখা যায়। এখানে জেলা প্রশাসন পরিচালিত ক্যান্টিন রয়েছে।',
    transportBangla: 'চাঁদের গাড়ি (১০০০-১৫০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'nilgiri',
    nameBangla: 'নীলগিরি রিসোর্ট',
    nameEnglish: 'Nilgiri',
    type: 'hill',
    coordinates: { lat: 21.9189, lng: 92.3275 },
    elevationFeet: '২২০০ ফুট',
    distanceFromSadarKm: '৪৭ কি.মি.',
    entryFeeBangla: '২০ টাকা',
    descriptionBangla: 'বাংলাদেশ সেনাবাহিনী পরিচালিত চমৎকার পাহাড়ি পর্যটন কেন্দ্র ও রিসোর্ট। মেঘের উপর ভাসার অনাবিল অভিজ্ঞতা। সূর্যাস্ত ও সূর্যোদয় দুটিই এখান থেকে অতি চমৎকার দেখায়। আগে থেকে বুকিং দিয়ে কটেজে থাকা যায়।',
    transportBangla: 'চাঁদের গাড়ি রিজার্ভ (১৮০০-২৫০০ টাকা চিম্বুকসহ)',
    permitRequired: false
  },

  // Ruma Region
  {
    id: 'ruma',
    nameBangla: 'রুমা সদর',
    nameEnglish: 'Ruma Sadar',
    type: 'town',
    coordinates: { lat: 22.0531, lng: 92.3756 },
    distanceFromSadarKm: '৪৮ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে (পারমিট লাগে)',
    descriptionBangla: 'কেওক্রাডং ও বগালেক ট্র্যাকিংয়ের মূল বেইজ ক্যাম্প। রুমা বাজার বাসস্টেশন বা নদী পথ দিয়ে এখানে আসা যায়। এখানে সরকারি সেনা ক্যাম্প ও থানায় নাম ও এনআইডি সহ পারমিট নিতে হয়। গাইড নেওয়া বাধ্যতামূলক।',
    transportBangla: 'বান্দরবান শহর থেকে চাঁদের গাড়ি সরাসরি (১৫০০-২৫০০ টাকা)',
    permitRequired: true,
    permitLocationBangla: 'রুমা বাজার জোনে সেনা ক্যাম্প ও থানা'
  },
  {
    id: 'boga_lake',
    nameBangla: 'বগালেক',
    nameEnglish: 'Boga Lake',
    type: 'lake',
    coordinates: { lat: 21.9863, lng: 92.4356 },
    elevationFeet: '১২০০ ফুট (উচ্চ পাহাড়)',
    distanceFromSadarKm: '৬৫ কি.মি.',
    entryFeeBangla: '১০০-২০০ টাকা (পারমিট)',
    descriptionBangla: 'বাংলাদেশের সর্বোচ্চ প্রাকৃতিক হ্রদ। প্রায় ৬০ ফুট গভীর এবং রহস্যময় অগ্নিকুণ্ডাকৃতি পাহাড়চূড়া। এখানে আদিবাসী বম আদিবাসীদের কটেজে রাতযাপন অত্যন্ত আকর্ষণীয়। এটি কেওক্রাডং ট্রেকের মূল বডি জোন।',
    transportBangla: 'রুমা বাজার থেকে চাঁদের গাড়ি হয়ে ট্র্যাকিং / পায়ে হাঁটা',
    permitRequired: true,
    permitLocationBangla: 'রুমা বাজার ও বগালেক রি-চেক রিসোর্ট কটেজ'
  },
  {
    id: 'keokradong',
    nameBangla: 'কেওক্রাডং পাহাড় চূড়া',
    nameEnglish: 'Keokradong',
    type: 'hill',
    coordinates: { lat: 21.9500, lng: 92.5167 },
    elevationFeet: '২৮৯৭ ফুট (৮৮৩ মিটার)',
    distanceFromSadarKm: '৭৮ কি.মি.',
    entryFeeBangla: 'গাইড নিতে হবে',
    descriptionBangla: 'বাংলাদেশের দ্বিতীয় বা তৃতীয় সর্বোচ্চ পর্বতশৃঙ্গ। বগালেক থেকে পায়ে হেঁটে ট্র্যাকিং করে ৩-৪ ঘণ্টা পথ পাড়ি দিয়ে এই শৃঙ্গে পৌঁছানো যায়। আদিবাসী পাহাড় ও কটেজের দৃশ্য অতুলনীয়।',
    transportBangla: 'বগালেক থেকে ৩-৪ ঘণ্টার পায়ে হাঁটা কঠিন ট্রেকিং রুট',
    permitRequired: true,
    permitLocationBangla: 'বগালেক সেনা ক্যাম্প রিচেক পোস্ট'
  },
  {
    id: 'jadipai',
    nameBangla: 'জাদিপাই ঝরনা',
    nameEnglish: 'Jadipai Waterfall',
    type: 'waterfall',
    coordinates: { lat: 21.9361, lng: 92.5311 },
    distanceFromSadarKm: '৮৩ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কেইাক্রাডংয়ের কাছে অবস্থিত সবচেয়ে সুন্দর পাহাড়ি ট্রেইল ঝরনা। কেওক্রাডং শেষ করে পাসিং পাড়া হয়ে প্রায় ২ ঘণ্টা নিচে নামলে এই অসামান্য জলপ্রপাত মেলে। পানির গর্জন ও পাথুরে ট্রেইল অপূর্ব।',
    transportBangla: 'কেওক্রাডং ও পাসিং পাড়া থেকে প্রায় ১.৫-২ ঘণ্টার কঠিন ডাউনহিল ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'rijhuk',
    nameBangla: 'ঋজুক ঝরনা',
    nameEnglish: 'Rijhuk Waterfall',
    type: 'waterfall',
    coordinates: { lat: 22.0911, lng: 92.3556 },
    distanceFromSadarKm: '৪০ কি.মি.',
    entryFeeBangla: 'নৌকা ভাড়া',
    descriptionBangla: 'সাঙ্গু নদীর তীরে রুমার পথে অবস্থিত একটি অনন্য ঝরনা। সোজাসুজি উঁচু পাহাড় থেকে নদীগর্ভে জলরাশি আছড়ে পড়ে। শান্ত ও নির্জন পরিবেশে বোট নিয়ে এর পানির ফোয়ারার নিচে যাওয়া যায়।',
    transportBangla: 'রুমা রুটে সাঙ্গু নদী দিয়ে ইঞ্জিন বোর্ডে (৬০০-১০০০ টাকা)',
    permitRequired: false
  },
  {
    id: 'munlai_para',
    nameBangla: 'মুনলাই পাড়া (Eco-Village)',
    nameEnglish: 'Munlai Para',
    type: 'cultural',
    coordinates: { lat: 22.0315, lng: 92.3962 },
    distanceFromSadarKm: '৫৪ কি.মি.',
    entryFeeBangla: '১০০ টাকা',
    descriptionBangla: 'রুমা বাজার থেকে কাছে রুমা খালের পাড়ে বম উপজাতিদের একটি সুন্দর ইকো ট্যুরিজম গ্রাম। এখানে জিপলাইন চালিত অ্যাডভেঞ্চার রাইড, কায়াকিং ও পাহাড়ি কটেজ সংস্কৃতি বেশ আকর্ষণীয়।',
    transportBangla: 'রুমা থেকে সিএনজি বা চাঁদের গাড়ি',
    permitRequired: false
  },
  {
    id: 'tinap_saitar',
    nameBangla: 'তিনাপ সাইতার',
    nameEnglish: 'Tinap Saitar',
    type: 'waterfall',
    coordinates: { lat: 22.1051, lng: 92.4189 },
    distanceFromSadarKm: '৭০ কি.মি.',
    entryFeeBangla: 'গাইড ফি',
    descriptionBangla: 'পাইন্দু খালের পাড়ে অবস্থিত বাংলাদেশের অন্যতম চওড়া জলপ্রপাত। রোয়াংছড়ি বা রুমা বাজার থেকে আটঘরিয়া পাড়া হয়ে বিশাল পাহাড়ি খাড়া রাস্তা ট্র্যাকিং করে এখানে দীর্ঘ ১০ ঘণ্টা হেঁটে যেতে হয়।',
    transportBangla: 'রোয়াংছড়ি/রুমা হয়ে দীর্ঘ ৩-৪ ঘণ্টার অতি দুর্গম ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'chingri_falls',
    nameBangla: 'চিংড়ি ঝরনা',
    nameEnglish: 'Chingri Waterfall',
    type: 'waterfall',
    coordinates: { lat: 21.9683, lng: 92.4644 },
    distanceFromSadarKm: '৭০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'বগালেক থেকে কেওক্রাডং চূড়ার পথে প্রথম দুর্গম ঝরনা। ট্র্যাকিংয়ের প্রায় ১ ঘণ্টার মধ্যে পাথুরে ঝিরিপথ ও পিচ্ছিল পাথর টপকে এর কাছে যাওয়া যায়। ঝরনাটির শান্ত শীতল পানি ট্র্যাকারদের ক্লান্তি দূর করে।',
    transportBangla: 'বগালেক থেকে ১ ঘণ্টার হাঁটা পথ',
    permitRequired: true
  },

  // Thanchi Region
  {
    id: 'thanchi',
    nameBangla: 'থানচি সদর',
    nameEnglish: 'Thanchi',
    type: 'town',
    coordinates: { lat: 21.7867, lng: 92.4289 },
    distanceFromSadarKm: '৮৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে (পারমিট)',
    descriptionBangla: 'অমিয়াখুম, নাফাখুম, রেমাক্রি ট্র্যাকিংয়ের হেডকোয়ার্টার। চিম্বুক নীলগিরি হয়ে চাদের গাড়িতে এখানে যাওয়ার সবচেয়ে সুন্দর আঁকাবাঁকা সড়ক। বিজিবি ক্যাম্প ও থানায় লিখিত ছাড়পত্র নিয়ে নৌকায় রওনা হতে হয়।',
    transportBangla: 'বান্দরবান থেকে বাস (২০০ টাকা) অথবা চাঁদের গাড়ি সরাসরি (১৮০০-২৮০০ টাকা)',
    permitRequired: true,
    permitLocationBangla: 'থানচি ঘাট বিজিবি ক্যাম্প ও পুলিশ স্টেশন'
  },
  {
    id: 'remakri',
    nameBangla: 'রেমাক্রি বাজার',
    nameEnglish: 'Remakri',
    type: 'town',
    coordinates: { lat: 21.6521, lng: 92.4820 },
    distanceFromSadarKm: '১০৭ কি.মি.',
    entryFeeBangla: 'নৌকার ভাড়া সাপেক্ষ',
    descriptionBangla: 'সাঙ্গু নদীর পাড়ে একটি অনাবিল মারমা জনপদ। থানচি থেকে ২ ঘণ্টা ইঞ্জিন বোটে চমৎকার তিন্দু বড়পাথর পার হয়ে এখানে আসতে হয়। রাতে আদিবাসী মাচাং ঘরে থাকার শান্ত পাহাড়ি অভিজ্ঞতা অনন্য।',
    transportBangla: 'থানচি ঘাট থেকে ইঞ্জিন নৌকা (রিজার্ভ ৩০০০-৪০০০ টাকা যাতায়াত)',
    permitRequired: true,
    permitLocationBangla: 'থানচি বিজিবি ও রেমাক্রি আর্মি ক্যাম্প'
  },
  {
    id: 'nafakhum',
    nameBangla: 'নাফাখুম জলপ্রপাত',
    nameEnglish: 'Nafakhum',
    type: 'waterfall',
    coordinates: { lat: 21.6256, lng: 92.4612 },
    distanceFromSadarKm: '১১২ কি.মি.',
    entryFeeBangla: 'গাইড ফি',
    descriptionBangla: 'রেমাক্রি খাল খণ্ডে অবস্থিত বাংলাদেশের অন্যতম বৃহৎ গতিসম্পন্ন জলপ্রপাত যা "বাংলার নায়াগ্রা" নামে পরিচিত। রেমাক্রি থেকে খালের পিচ্ছিল ও ট্র্যাকিং ট্রেইল ধরে ৪-৫ কিলোমিটার মাঝারি ট্র্যাকিং করে পৌঁছানো যায়।',
    transportBangla: 'রেমাক্রি বাজার থেকে ১.৫-২ ঘণ্টার পিচ্ছিল খালের পাশ দিয়ে ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'amiakhum',
    nameBangla: 'অমিয়াখুম ঝরনা',
    nameEnglish: 'Amiakhum',
    type: 'waterfall',
    coordinates: { lat: 21.5741, lng: 92.5539 },
    distanceFromSadarKm: '১২৫ কি.মি.',
    entryFeeBangla: 'বিশেষ গাইড রুট',
    descriptionBangla: 'নিঃসন্দেহে বাংলাদেশের দুর্গমতম ও সবচেয়ে সুন্দর ঝরনা। গভীর সংরক্ষিত পাহাড়ি অরণ্যে বিশাল পাথরের খাড়া দেওয়াল ও স্বচ্ছ জলধারা। নাফাখুম থেকে দুর্গম ট্রেইল, খাড়া থুইসাপাড়া ও দেবতা পাহাড় হয়ে নামতে হয়।',
    transportBangla: 'রেমাক্রি/থুইসাপাড়া থেকে ৫-৭ ঘণ্টার মারাত্মক খাড়া পাহাড়ি ট্র্যাকিং',
    permitRequired: true,
    permitLocationBangla: 'থানচি ও রেমাক্রি ক্যাম্প'
  },
  {
    id: 'vella_khum',
    nameBangla: 'ভেলাখুম',
    nameEnglish: 'Vella Khum',
    type: 'lake',
    coordinates: { lat: 21.5790, lng: 92.5412 },
    entryFeeBangla: 'ভেলা ভাড়া ৫০ টাকা',
    distanceFromSadarKm: '১২৩ কি.মি.',
    descriptionBangla: 'অমিয়াখুমের ঠিক পাশেই অবস্থিত একটি সরু নদীখাত খণ্ড। দুই পাশে সুউচ্চ পাথুরে পাহাড়, নিচে থমথমে গভীর জলমালা। আদিবাসী বাঁশের ভেলায় চড়ে ভেলাখুমের ভেতর নিস্তব্ধ যাত্রা অবিশ্বাস্য রোমাঞ্চকর।',
    transportBangla: 'অমিয়াখুম ঝরনার সাথে একই রুটে পাহাড়ি ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'satvhai_khum',
    nameBangla: 'সাতভাইখুম',
    nameEnglish: 'Satvhai Khum',
    type: 'waterfall',
    coordinates: { lat: 21.5830, lng: 92.5330 },
    entryFeeBangla: 'গাইড প্রয়োজন',
    distanceFromSadarKm: '১২০ কি.মি.',
    descriptionBangla: 'রেমাক্রি খালের আরও ভেতরের দিকে সাতটি বিশাল অনুভূমিক শিলাস্তরের খাঁজ দিয়ে প্রবাহিত জলপ্রবাহ ও পাথুরে খাঁড়ি। ভেলা বা লাইফ জ্যাকেট নিয়ে দুর্গম ট্র্যাকিং করে যেতে হয়।',
    transportBangla: 'রেমাক্রি খালের ভেতরের দিকে অতি দুর্গম ঝিরিপথ ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'tazingdong',
    nameBangla: 'তাজিংডং পর্বত (বিজয়)',
    nameEnglish: 'Tazing Dong',
    type: 'hill',
    coordinates: { lat: 21.8150, lng: 92.5850 },
    elevationFeet: '৪০৩৯ ফুট (১২৩১ মিটার)',
    distanceFromSadarKm: '৯০ কি.মি.',
    entryFeeBangla: 'পারমিট',
    descriptionBangla: 'সর্বোচ্চ শৃঙ্গ বলে পরিগণিত এটি অত্যন্ত দুর্গম ও সংরক্ষিত আদিবাসী পাহাড়ী অঞ্চলে অবস্থিত। রুমা ও থানচি দুটি উপজেলার সীমান্ত অঞ্চলে অবস্থিত হওয়ায় এটি অত্যন্ত আকর্ষণীয় কিন্তু কায়িক পরিশ্রমসাধ্য।',
    transportBangla: 'রুমা বা থানচি হয়ে পাহাড়ি দীর্ঘ ট্র্যাকিং রুট',
    permitRequired: true
  },

  // Alikadam Region
  {
    id: 'alikadam',
    nameBangla: 'আলীকদম সদর',
    nameEnglish: 'Alikadam',
    type: 'town',
    coordinates: { lat: 21.6442, lng: 92.3089 },
    distanceFromSadarKm: '১১০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'মারায়ন তং ও দামতুয়া ঝরনার ট্র্যাকিং গেটওয়ে। এটি চিম্বুক পাহাড়ের দক্ষিণ পাশ দিয়ে অথবা সরাসরি মাতামুহুরী নদী তীরবর্তী সড়ক হয়ে যাওয়া যায়। এখানকার স্থানীয় আলীর সুড়ঙ্গ এবং উচ্চ ডিম পাহাড় বেশ জনপ্রিয়।',
    transportBangla: 'চট্টগ্রাম ও কক্সবাজার থেকে সরাসরি বাস বা সিএনজি পাওয়া যায়',
    permitRequired: false
  },
  {
    id: 'alis_tunnel',
    nameBangla: 'আলীর সুড়ঙ্গ',
    nameEnglish: 'Alis Tunnel',
    type: 'cave',
    coordinates: { lat: 21.6320, lng: 92.3250 },
    distanceFromSadarKm: '১১৩ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'মাতামুহুরী নদীর কাছে আলীকদম বাজারে অনতিদূরে পাহাড়ের নিচে অবস্থিত তিনটি প্রাকৃতিক আদি সুড়ঙ্গ বা গুহা। গুহার ভেতরে মশাল বা টর্চ জ্বালিয়ে কর্দমাক্ত পথ টপকে প্রবেশ করতে হয়।',
    transportBangla: 'আলীকদম বাজার থেকে টমটম বা অটো নিয়ে হেঁটে যাওয়া যায় (১৫ মিনিট)',
    permitRequired: false
  },
  {
    id: 'dim_hill',
    nameBangla: 'ডিম পাহাড়',
    nameEnglish: 'Dim Hill',
    type: 'hill',
    coordinates: { lat: 21.7011, lng: 92.3522 },
    elevationFeet: '২৫০০ ফুট',
    distanceFromSadarKm: '১২৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'দক্ষিণ এশিয়ার অন্যতম সর্বোচ্চ পিচঢালা সড়ক ডিম পাহাড় রাস্তা। থানচি এবং আলীকদম উপজেলাকে সংযোগকারী এই সড়ক মেঘমালার মায়াবী কুণ্ডলীর ভেতর অত্যন্ত চমৎকার ড্রাইভওয়ে সমৃদ্ধ।',
    transportBangla: 'আলীকদম বা থানচি থেকে চাদের গাড়ি বা বাইক রিজার্ভ',
    permitRequired: false
  },
  {
    id: 'marayan_tong',
    nameBangla: 'মারায়ন তং পাহাড় চূড়া',
    nameEnglish: 'Marayan Tong',
    type: 'hill',
    coordinates: { lat: 21.6850, lng: 92.2680 },
    elevationFeet: '১৬৪০ ফুট',
    distanceFromSadarKm: '১২৪ কি.মি.',
    entryFeeBangla: '১০০ টাকা ক্যাম্পিং',
    descriptionBangla: 'আলীকদমের সর্বোচ্চ সুন্দর সবুজ পাহাড় চূড়া যেখানে বৌদ্ধদের মন্দির ও সুন্দর আদিবাসী বসতি রয়েছে। ক্যাম্পিং রাইডারদের জন্য চমৎকার উন্মুক্ত প্রান্তর। চূড়া থেকে দিগন্ত বিস্তৃত পাহাড়ের সারি দেখা যায়।',
    transportBangla: 'আলীকদম বাজার থেকে সিএনজিতে সিলহাল পাড়া, সেখান থেকে খাঁড়া পাহাড়ে ১.৫ ঘণ্টা ট্র্যাকিং',
    permitRequired: false
  },
  {
    id: 'damtua',
    nameBangla: 'দামতুয়া জলপ্রপাত',
    nameEnglish: 'Damtua Waterfall',
    type: 'waterfall',
    coordinates: { lat: 21.6410, lng: 92.3920 },
    distanceFromSadarKm: '১৩৩ কি.মি.',
    entryFeeBangla: 'গাইড প্রয়োজন',
    descriptionBangla: 'আলীকদম-থানচি সড়কের পাশে গভীর অরণ্যে অবস্থিত জোড়া ধারা সম্পন্ন এক অতি আশ্চর্য জলপ্রপাত। খাড়া পাহাড়, ঝিরি পথ ও গভীর বন পথ ধরে প্রায় ৩ ঘণ্টা হেঁটে ট্রেকাররা এই অবিস্মরণীয় ঝরনা খুঁজে পান।',
    transportBangla: 'আলীকদম থেকে চাঁদের গাড়িতে ১৭ কি.মি. সড়ক পয়েন্ট, সেখান থেকে ৩ ঘণ্টার পাহাড়ে হেঁটে ট্র্যাকিং',
    permitRequired: false
  },
  {
    id: 'saka_haphong',
    nameBangla: 'সাকাহাফং পর্বত (Saka Haphong)',
    nameEnglish: 'Saka Haphong',
    type: 'hill',
    coordinates: { lat: 21.7871, lng: 92.6033 },
    elevationFeet: '৩৪৫১ ফুট',
    distanceFromSadarKm: '১৩০ কি.মি.',
    entryFeeBangla: 'পারমিট লাগবে',
    descriptionBangla: 'বাংলাদেশের বেসরকারি মেয়াদে সর্বোচ্চ বা দ্বিতীয় সর্বোচ্চ পর্বতশৃঙ্গ। এটি থানচি ও রুমা জোনের সীমানায় অবস্থিত ও অত্যন্ত আকর্ষণীয় ও কায়িক শ্রমসাধ্য পাথুরে রুট। ট্র্যাকারদের স্বপ্নচূড়া।',
    transportBangla: 'থানচি বা রুমা সদর থেকে গাইডসহ দুর্গম দীর্ঘ ট্র্যাকিং রুট',
    permitRequired: true
  },
  {
    id: 'capital_peak',
    nameBangla: 'ক্যাপিটাল পিক',
    nameEnglish: 'Capital Peak',
    type: 'hill',
    coordinates: { lat: 21.8475, lng: 92.5365 },
    elevationFeet: '৩০১৫ ফুট',
    distanceFromSadarKm: '১১০ কি.মি.',
    entryFeeBangla: 'গাইড ফি',
    descriptionBangla: 'রুমা উপজেলার সুদূর উত্তর-পূর্ব জোনে সুদূর সীমান্তে অবস্থিত একটি অনন্য সমতল সদৃশ পাহাড়  চূড়া। কেওক্রাডং ও পাসিং পাড়ার কাছের আকর্ষণীয় পাহাড় চূড়া।',
    transportBangla: 'বগালেক ও কেওক্রাডং হয়ে অগ্রসর গভীর পার্বত্য ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'naikkhamukh',
    nameBangla: 'নাইক্ষামুখ খুম',
    nameEnglish: 'Naikkhamukh',
    type: 'waterfall',
    coordinates: { lat: 21.5641, lng: 92.5592 },
    distanceFromSadarKm: '১২৬ কি.মি.',
    entryFeeBangla: 'গাইড লাগবে',
    descriptionBangla: 'অমিয়াখুমের খুব কাছেই নিয়াখো খালের অভ্যন্তরের এক পাথুরে জাদুময় নদীখাত বা খুম। দুইপাশে আকাশচুম্বী পাথর দেয়াল আর নিচে হীমশীতল জলের প্রবাহ।',
    transportBangla: 'থানচি হয়ে রেমাক্রি, থুইসাপাড়া ও দেবতা পাহাড় ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'raikhiang_falls',
    nameBangla: 'রাইক্ষাং ঝর্ণা ও হ্রদ',
    nameEnglish: 'Raikhiang Waterfall',
    type: 'waterfall',
    coordinates: { lat: 22.0125, lng: 92.4831 },
    distanceFromSadarKm: '৮৮ কি.মি.',
    entryFeeBangla: 'গাইড সাপেক্ষ',
    descriptionBangla: 'বান্দরবানের রুমা উপজেলার নিভৃত কোণে অবস্থিত এক অতি চোখ জুড়ানো জলধারা। এটি রাইক্ষাং খালের অপরূপ ট্রেইলের উৎস মুখে তীব্র গতিতে বহমান।',
    transportBangla: 'রুমা বাজার থেকে চাঁদের গাড়ি বা পায়ে হাঁটা এডভেঞ্চার ঝিরিপথ',
    permitRequired: true
  },
  {
    id: 'darjeeling_para',
    nameBangla: 'দার্জিলিংপাড়া',
    nameEnglish: 'Darjeeling Para',
    type: 'cultural',
    coordinates: { lat: 21.9610, lng: 92.5025 },
    elevationFeet: '২৭০০ ফুট',
    distanceFromSadarKm: '৭৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কেওক্রাডং পাহাড়ের পাদদেশে অবস্থিত দেশের পরিচ্ছন্নতম ও সবচেয়ে সাজানো উপজাতি বম পাড়া। এখানে হরেক রকমের বাহারি ফুলের বাগান ও মনোহর আবহ রয়েছে।',
    transportBangla: 'বগালেক হয়ে ৩ ঘণ্টার মনোরম চড়াই-উতরাই ট্র্যাকিং রুট',
    permitRequired: true
  },
  {
    id: 'passing_para',
    nameBangla: 'পাসিংপাড়া',
    nameEnglish: 'Passing Para',
    type: 'cultural',
    coordinates: { lat: 21.9421, lng: 92.5250 },
    elevationFeet: '৩০৬৫ ফুট',
    distanceFromSadarKm: '৭৯ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কেওক্রাডং চূড়া টপকে অবস্থিত বাংলাদেশের সর্বোচ্চ আদিবাসী গ্রাম বা পাড়া। এখানে সবসময় কুয়াশা ও মেঘের মায়াবী ভেলা খেলা করে। শীতকালে চরম ঠান্ডা থাকে।',
    transportBangla: 'বগালেক ও কেওক্রাডং পেরিয়ে পায়ে হাঁটা ট্র্যাকিং পথ',
    permitRequired: true
  },
  {
    id: 'rumana_para',
    nameBangla: 'রুমানাপাড়া',
    nameEnglish: 'Rumana Para',
    type: 'cultural',
    coordinates: { lat: 21.8950, lng: 92.5150 },
    distanceFromSadarKm: '৮৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কেওক্রাডং ও জাদিপাই ঝরনা থেকে থানচি বা থুইসাপাড়ার দিকে যাওয়ার রোমাঞ্চকর ট্রেইলে অবস্থিত বড় ও শান্ত উপজাতি পাড়া। চমৎকার পাহাড়ি আতিথেয়তার জন্য সুপরিচিত।',
    transportBangla: 'কেওক্রাডং থেকে জাদিপাই ট্রেইল হয়ে অগ্রসর গভীর ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'sungsang_para',
    nameBangla: 'সুংসাংপাড়া',
    nameEnglish: 'Sungsang Para',
    type: 'cultural',
    coordinates: { lat: 21.8610, lng: 92.5420 },
    distanceFromSadarKm: '১০০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'রুমা ও থানচির সীমানায় সাঙ্গু ও প্রাঞ্জা খালের গভীর উপত্যকায় অবস্থিত ঐতিহাসিক জুমচাষী ও উপজাতিদের মনোরম পাহাড়ি গ্রাম।',
    transportBangla: 'রুমা বা থানচি হয়ে পাহাড়ি গিরিপথ ও দুর্গম খাড়া পাহাড় ডাউনহিল ডাউন ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'baklai',
    nameBangla: 'বাকলাই পাড়া ও ঝর্ণা',
    nameEnglish: 'Baklai',
    type: 'cultural',
    coordinates: { lat: 21.7580, lng: 92.5310 },
    elevationFeet: '২২০০ ফুট',
    distanceFromSadarKm: '১০৫ কি.মি.',
    entryFeeBangla: 'গাইড আবশ্যক',
    descriptionBangla: 'বিখ্যাত বাকলাই ঝর্ণার কাছাকাছি অবস্থিত ঐতিহ্যবাহী পাহাড়ি পাড়া। এটি রুমা থেকে থানচি যাওয়ার দুর্গম প্রাচীন ট্রেকার্স রুটে অবস্থিত চমৎকার গ্রাম।',
    transportBangla: 'থানচি বা রুমা কেওক্রাডং হয়ে পায়ে হাঁটা অ্যাডভেঞ্চার ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'boding_para',
    nameBangla: 'বোডিংপাড়া',
    nameEnglish: 'Boding Para',
    type: 'cultural',
    coordinates: { lat: 22.0250, lng: 92.4220 },
    distanceFromSadarKm: '৫৫ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'রুমা খালের চমৎকার প্রান্তর ও নদীখাতের উপরে পাহাড়ের ধাপে ধাপে গড়ে ওঠা বম উপজাতিদের মনোরম এবং সুন্দর আদি পাড়া।',
    transportBangla: 'রুমা বাজার থেকে চাঁদের গাড়ি বা ট্র্যাকিং',
    permitRequired: true
  },
  {
    id: 'raikhiang_pukur_para',
    nameBangla: 'রাইক্ষাং পুকুর পাড়া',
    nameEnglish: 'Raikhiang Pukur Para',
    type: 'cultural',
    coordinates: { lat: 22.0010, lng: 92.4630 },
    distanceFromSadarKm: '৮০ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'রহস্যময় রাইক্ষাং পুকুর বা লেক ঘেষে গড়ে ওঠা শান্ত ও মনোরম ইকো-ভিলেজ। বম নৃগোষ্ঠীর আদি সংস্কৃতি সমৃদ্ধ অনন্য গ্রাম।',
    transportBangla: 'রুমা সদর থেকে ৩-৪ ঘণ্টার বগালেক-রাইক্ষাং অ্যাডভেঞ্চার রুট',
    permitRequired: true
  },
  {
    id: 'sajai_para',
    nameBangla: 'সাজাইপাড়া',
    nameEnglish: 'Sajai Para',
    type: 'cultural',
    coordinates: { lat: 21.8210, lng: 92.5480 },
    distanceFromSadarKm: '৯৬ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'কেওক্রাডংয়ের দক্ষিণ পাশে তাজিংডং সংলগ্ন অঞ্চলের অত্যন্ত উঁচুতে মনোরম ধাপে অবস্থিত ট্রাইবাল পাড়া। মেঘ ও জুমের চমৎকার সমারোহ।',
    transportBangla: 'কেওক্রাডং বা থানচি জোন থেকে কঠিন চড়াই ট্র্যাকিং পথ',
    permitRequired: true
  },
  {
    id: 'noyacharan_para',
    nameBangla: 'নয়াচরণপাড়া',
    nameEnglish: 'Noyacharan Para',
    type: 'cultural',
    coordinates: { lat: 22.1210, lng: 92.4350 },
    distanceFromSadarKm: '৬২ কি.মি.',
    entryFeeBangla: 'বিনামূল্যে',
    descriptionBangla: 'রোয়াংছড়ির গভীর পার্বত্য অঞ্চলের এবং মনোরম তিনাপ সাইতার ট্রেইল সংলগ্ন শান্ত ও পরিচ্ছন্ন পাহাড়ি পাড়া।',
    transportBangla: 'রোয়াংছড়ি থেকে ট্র্যাকিং বা সিএনজি যোগে কানাইজোড় পাড়া হয়ে হেঁটে',
    permitRequired: true
  },
  {
    id: 'tindu',
    nameBangla: 'তিন্দু বড়পাথর ও গ্রাম',
    nameEnglish: 'Tindu',
    type: 'town',
    coordinates: { lat: 21.7400, lng: 92.4500 },
    distanceFromSadarKm: '৯৬ কি.মি.',
    entryFeeBangla: 'নৌকা ভাড়া',
    descriptionBangla: 'সাঙ্গু নদীর বাঁকে সবচেয়ে সুন্দর বড়পাথর এলাকা বেষ্টিত মারমা পাড়া। মেঘ-পাহাড় ও সাঙ্গু নদীর অপূর্ব মেলবন্ধনে একে বান্দরবান ভূস্বর্গ ও তিন্দু বলা হয়।',
    transportBangla: 'থানচি ঘাট থেকে লোকাল বা রিজার্ভ ইঞ্জিন নৌকায় ১ ঘণ্টা পথ',
    permitRequired: true
  }
];

// High fidelity polylines for routes representing roads or treks
export const ROUTES: RouteSegment[] = [
  // Starting to Bandarban
  {
    id: 'dhaka-to-sadar',
    fromId: 'dhaka',
    toId: 'sadar',
    distanceKm: 340,
    timeLabelBangla: '৭-৮ ঘণ্টা (বাস)',
    costLabelBangla: '৭০০ - ১২০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 23.8103, lng: 90.4125 }, // Dhaka
      { lat: 23.5000, lng: 90.7000 }, // Comilla
      { lat: 22.9000, lng: 91.4000 }, // Feni
      { lat: 22.3569, lng: 91.7832 }, // Chittagong
      { lat: 22.1950, lng: 92.2183 }  // Bandarban Sadar
    ]
  },
  {
    id: 'sylhet-to-dhaka',
    fromId: 'sylhet',
    toId: 'dhaka',
    distanceKm: 240,
    timeLabelBangla: '৫-৬ ঘণ্টা (বাস/ট্রেন)',
    costLabelBangla: '৪০০ - ৮০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 24.8949, lng: 91.8687 }, // Sylhet
      { lat: 24.3000, lng: 91.4000 }, // Habiganj
      { lat: 24.0000, lng: 90.9000 }, // Narsingdi
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'rajshahi-to-dhaka',
    fromId: 'rajshahi',
    toId: 'dhaka',
    distanceKm: 250,
    timeLabelBangla: '৫-৬ ঘণ্টা (বাস/ট্রেন)',
    costLabelBangla: '৪৫০ - ৯০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 24.3745, lng: 88.6042 }, // Rajshahi
      { lat: 24.4000, lng: 89.3000 }, // Natore
      { lat: 24.2000, lng: 89.8000 }, // Tangail
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'khulna-to-dhaka',
    fromId: 'khulna',
    toId: 'dhaka',
    distanceKm: 230,
    timeLabelBangla: '৪-৫ ঘণ্টা (পদ্মা সেতু বাস)',
    costLabelBangla: '৫০০ - ১০০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 22.8456, lng: 89.5403 }, // Khulna
      { lat: 23.2000, lng: 89.8000 }, // Gopalganj
      { lat: 23.5000, lng: 90.3000 }, // Mawa (Padma Bridge)
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'barisal-to-dhaka',
    fromId: 'barisal',
    toId: 'dhaka',
    distanceKm: 180,
    timeLabelBangla: '৩.৫-৪.৫ ঘণ্টা (বাস)',
    costLabelBangla: '৪০০ - ৮০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 22.7010, lng: 90.3535 }, // Barisal
      { lat: 23.1000, lng: 90.2500 }, // Madaripur
      { lat: 23.5000, lng: 90.3000 }, // Padma Bridge
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'rangpur-to-dhaka',
    fromId: 'rangpur',
    toId: 'dhaka',
    distanceKm: 330,
    timeLabelBangla: '৬-৭ ঘণ্টা (বাস)',
    costLabelBangla: '৫৫০ - ১২০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 25.7508, lng: 89.2467 }, // Rangpur
      { lat: 24.8500, lng: 89.3700 }, // Bogra
      { lat: 24.3500, lng: 89.9000 }, // Sirajganj Jamuna Bridge
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'coxsbazar-to-sadar',
    fromId: 'coxsbazar',
    toId: 'sadar',
    distanceKm: 115,
    timeLabelBangla: '৩ ঘণ্টা (সরাসরি বাস)',
    costLabelBangla: '২২০ - ৩০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 21.4272, lng: 91.9701 }, // Cox's Bazar
      { lat: 21.6500, lng: 92.0500 }, // Ramu
      { lat: 21.9000, lng: 92.1500 }, // Lohagara / Keranihat
      { lat: 22.1950, lng: 92.2183 }  // Bandarban Sadar
    ]
  },
  {
    id: 'rangamati-to-sadar',
    fromId: 'rangamati',
    toId: 'sadar',
    distanceKm: 85,
    timeLabelBangla: '২-২.৫ ঘণ্টা (কানেক্টিং বাস)',
    costLabelBangla: '১৮০ - ২৫০ টাকা',
    mode: 'bus',
    path: [
      { lat: 22.6513, lng: 92.1791 }, // Rangamati
      { lat: 22.5000, lng: 92.1000 }, // Ranirhat
      { lat: 22.3000, lng: 92.1500 }, // Rajasthali / Bandarban Road
      { lat: 22.1950, lng: 92.2183 }  // Bandarban Sadar
    ]
  },
  {
    id: 'khagrachhari-to-sadar',
    fromId: 'khagrachhari',
    toId: 'sadar',
    distanceKm: 135,
    timeLabelBangla: '৩.৫ ঘণ্টা (পার্বত্য বাস)',
    costLabelBangla: '২৫০ - ৩৫০ টাকা',
    mode: 'bus',
    path: [
      { lat: 23.1119, lng: 91.9790 }, // Khagrachhari
      { lat: 22.8000, lng: 91.9500 }, // Guimara
      { lat: 22.5000, lng: 91.9000 }, // Hathazari
      { lat: 22.1950, lng: 92.2183 }  // Bandarban Sadar
    ]
  },
  {
    id: 'mymensingh-to-dhaka',
    fromId: 'mymensingh',
    toId: 'dhaka',
    distanceKm: 120,
    timeLabelBangla: '৩-৪ ঘণ্টা (বাস/ট্রেন)',
    costLabelBangla: '১৫০ - ৩০০ টাকা',
    mode: 'bus',
    path: [
      { lat: 24.7471, lng: 90.4203 }, // Mymensingh
      { lat: 24.2500, lng: 90.4000 }, // Gazipur
      { lat: 23.8103, lng: 90.4125 }  // Dhaka
    ]
  },
  {
    id: 'chittagong-to-sadar',
    fromId: 'chittagong',
    toId: 'sadar',
    distanceKm: 92,
    timeLabelBangla: '২.৫-৩ ঘণ্টা (বাস)',
    costLabelBangla: '১৪০ - ২৫০ টাকা',
    mode: 'bus',
    path: [
      { lat: 22.3569, lng: 91.7832 }, // Chittagong
      { lat: 22.2500, lng: 91.9500 }, // Patiya
      { lat: 22.0917, lng: 92.0583 }, // Keranihat
      { lat: 22.1950, lng: 92.2183 }  // Bandarban Sadar
    ]
  },

  // Sadar to Sadar Spots
  {
    id: 'sadar-to-nilachal',
    fromId: 'sadar',
    toId: 'nilachal',
    distanceKm: 5,
    timeLabelBangla: '১৫ মিনিট (সিএনজি/জিপ)',
    costLabelBangla: '১৫০ - ৬০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1800, lng: 92.2100 },
      { lat: 22.1643, lng: 92.2031 }
    ]
  },
  {
    id: 'sadar-to-meghla',
    fromId: 'sadar',
    toId: 'meghla',
    distanceKm: 4,
    timeLabelBangla: '১০ মিনিট (অটো/সিএনজি)',
    costLabelBangla: '১০০ - ৫০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.2050, lng: 92.2000 },
      { lat: 22.2114, lng: 92.1953 }
    ]
  },
  {
    id: 'sadar-to-goldentemple',
    fromId: 'sadar',
    toId: 'goldentemple',
    distanceKm: 4,
    timeLabelBangla: '১০ মিনিট',
    costLabelBangla: '১০০ - ৩০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.2100, lng: 92.2150 },
      { lat: 22.2239, lng: 92.2192 }
    ]
  },
  {
    id: 'sadar-to-prantik_lake',
    fromId: 'sadar',
    toId: 'prantik_lake',
    distanceKm: 14,
    timeLabelBangla: '৩৫ মিনিট',
    costLabelBangla: '২০০ - ৮০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1900, lng: 92.1700 },
      { lat: 22.1812, lng: 92.1450 }
    ]
  },

  // Sadar down Sangu / Thanchi Road
  {
    id: 'sadar-to-shailopropat',
    fromId: 'sadar',
    toId: 'shailopropat',
    distanceKm: 8,
    timeLabelBangla: '২০ মিনিট (চাঁদের গাড়ি)',
    costLabelBangla: '১৫০ - ৬০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1750, lng: 92.2220 },
      { lat: 22.1558, lng: 92.2235 }
    ]
  },
  {
    id: 'shailopropat-to-milonchori',
    fromId: 'shailopropat',
    toId: 'milonchori',
    distanceKm: 4,
    timeLabelBangla: '৫ মিনিট',
    costLabelBangla: '১০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1558, lng: 92.2235 },
      { lat: 22.1510, lng: 92.2250 },
      { lat: 22.1481, lng: 92.2289 }
    ]
  },
  {
    id: 'milonchori-to-chimbuk',
    fromId: 'milonchori',
    toId: 'chimbuk',
    distanceKm: 14,
    timeLabelBangla: '৩৫ মিনিট',
    costLabelBangla: '৫০০ - ১০০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1481, lng: 92.2289 },
      { lat: 22.1100, lng: 92.2400 },
      { lat: 22.0833, lng: 92.2500 }
    ]
  },
  {
    id: 'chimbuk-to-nilgiri',
    fromId: 'chimbuk',
    toId: 'nilgiri',
    distanceKm: 22,
    timeLabelBangla: '৫০ মিনিট',
    costLabelBangla: '১০০০ - ১৫০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.0833, lng: 92.2500 },
      { lat: 22.0100, lng: 92.2900 },
      { lat: 21.9189, lng: 92.3275 }
    ]
  },
  {
    id: 'nilgiri-to-thanchi',
    fromId: 'nilgiri',
    toId: 'thanchi',
    distanceKm: 38,
    timeLabelBangla: '১ ঘণ্টা ১০ মিনিট',
    costLabelBangla: '১৫০০ - ২৫০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 21.9189, lng: 92.3275 },
      { lat: 21.8400, lng: 92.3800 },
      { lat: 21.7867, lng: 92.4289 }
    ]
  },

  // Sadar to Ruma
  {
    id: 'sadar-to-ruma',
    fromId: 'sadar',
    toId: 'ruma',
    distanceKm: 48,
    timeLabelBangla: '১.৫ ঘণ্টা (চাঁদের গাড়ি)',
    costLabelBangla: '১৫০০ - ২৫০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1300, lng: 92.2800 },
      { lat: 22.0800, lng: 92.3200 },
      { lat: 22.0531, lng: 92.3756 }
    ]
  },
  {
    id: 'sadar-to-rijhuk',
    fromId: 'sadar',
    toId: 'rijhuk',
    distanceKm: 40,
    timeLabelBangla: '২ ঘণ্টা (নৌকা)',
    costLabelBangla: ' নদী ভ্রমণ',
    mode: 'boat',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1400, lng: 92.2400 },
      { lat: 22.0911, lng: 92.3556 }
    ]
  },
  {
    id: 'ruma-to-boga-lake',
    fromId: 'ruma',
    toId: 'boga_lake',
    distanceKm: 17,
    timeLabelBangla: '৪৫ মিনিট (জিপ), বর্ষায় ট্র্যাকিং',
    costLabelBangla: '১৫০০ - ২০০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.0531, lng: 92.3756 },
      { lat: 22.0100, lng: 92.4100 },
      { lat: 21.9863, lng: 92.4356 }
    ]
  },
  {
    id: 'boga-lake-to-keokradong',
    fromId: 'boga_lake',
    toId: 'keokradong',
    distanceKm: 8,
    timeLabelBangla: '৩-৪ ঘণ্টা কঠিন ট্রেকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.9863, lng: 92.4356 },
      { lat: 21.9683, lng: 92.4644 }, // Chingri Falls
      { lat: 21.9540, lng: 92.4850 }, // Double falls
      { lat: 21.9500, lng: 92.5167 }  // Keokradong
    ]
  },
  {
    id: 'keokradong-to-jadipai',
    fromId: 'keokradong',
    toId: 'jadipai',
    distanceKm: 5,
    timeLabelBangla: '১.৫-২ ঘণ্টা পাহাড়ি উতরাই',
    costLabelBangla: 'বিপজ্জনক ট্র্যাকিং',
    mode: 'foot',
    path: [
      { lat: 21.9500, lng: 92.5167 },
      { lat: 21.9400, lng: 92.5250 },
      { lat: 21.9361, lng: 92.5311 }
    ]
  },
  {
    id: 'ruma-to-munlai-para',
    fromId: 'ruma',
    toId: 'munlai_para',
    distanceKm: 6,
    timeLabelBangla: '১২ মিনিট',
    costLabelBangla: '২০০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 22.0531, lng: 92.3756 },
      { lat: 22.0315, lng: 92.3962 }
    ]
  },

  // Thanchi Region Routes
  {
    id: 'thanchi-to-remakri',
    fromId: 'thanchi',
    toId: 'remakri',
    distanceKm: 22,
    timeLabelBangla: '২ ঘণ্টা (ইঞ্জিন নৌকা)',
    costLabelBangla: '২৫০০ - ৩০০০ টাকা',
    mode: 'boat',
    path: [
      { lat: 21.7867, lng: 92.4289 },
      { lat: 21.7400, lng: 92.4500 }, // Tindu
      { lat: 21.6521, lng: 92.4820 }  // Remakri
    ]
  },
  {
    id: 'remakri-to-nafakhum',
    fromId: 'remakri',
    toId: 'nafakhum',
    distanceKm: 5,
    timeLabelBangla: '১.৫-২ ঘণ্টা ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.6521, lng: 92.4820 },
      { lat: 21.6350, lng: 92.4700 },
      { lat: 21.6256, lng: 92.4612 }
    ]
  },
  {
    id: 'nafakhum-to-amiakhum',
    fromId: 'nafakhum',
    toId: 'amiakhum',
    distanceKm: 13,
    timeLabelBangla: '৫-৬ ঘণ্টা অত্যন্ত কঠিন ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.6256, lng: 92.4612 },
      { lat: 21.6000, lng: 92.5100 },
      { lat: 21.5790, lng: 92.5412 }, // Vella khum
      { lat: 21.5741, lng: 92.5539 }  // Amiakhum
    ]
  },

  // Alikadam Region Routes
  {
    id: 'thanchi-to-alikadam',
    fromId: 'thanchi',
    toId: 'alikadam',
    distanceKm: 33,
    timeLabelBangla: '১ ঘণ্টা (ডিম পাহাড় হয়ে চমৎকার সড়ক)',
    costLabelBangla: 'জিপ/চাঁদের গাড়ি',
    mode: 'chander_gari',
    path: [
      { lat: 21.7867, lng: 92.4289 },
      { lat: 21.7011, lng: 92.3522 }, // Dim Hill
      { lat: 21.6442, lng: 92.3089 }  // Alikadam
    ]
  },
  {
    id: 'alikadam-to-alis-tunnel',
    fromId: 'alikadam',
    toId: 'alis_tunnel',
    distanceKm: 3,
    timeLabelBangla: '১৫ মিনিট',
    costLabelBangla: '৫০ টাকা',
    mode: 'chander_gari',
    path: [
      { lat: 21.6442, lng: 92.3089 },
      { lat: 21.6320, lng: 92.3250 }
    ]
  },
  {
    id: 'alikadam-to-marayan-tong',
    fromId: 'alikadam',
    toId: 'marayan-tong',
    distanceKm: 14,
    timeLabelBangla: '১.৫ ঘণ্টা (খাঁড়া পাহাড় ট্র্যাকিং)',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.6442, lng: 92.3089 },
      { lat: 21.6600, lng: 92.2900 },
      { lat: 21.6850, lng: 92.2680 }
    ]
  },
  {
    id: 'alikadam-to-damtua',
    fromId: 'alikadam',
    toId: 'damtua',
    distanceKm: 23,
    timeLabelBangla: '২.৫ ঘণ্টা (১৭ কি.মি. জিপ + পাহাড়ি ট্র্যাকিং)',
    costLabelBangla: 'জিপ ও হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.6442, lng: 92.3089 },
      { lat: 21.6200, lng: 92.3600 },
      { lat: 21.6410, lng: 92.3920 }
    ]
  },
  {
    id: 'boga-lake-to-darjeeling-para',
    fromId: 'boga_lake',
    toId: 'darjeeling_para',
    distanceKm: 6,
    timeLabelBangla: '২-২.৫ ঘণ্টা জঙ্গল ও খাড়া ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.9863, lng: 92.4356 },
      { lat: 21.9700, lng: 92.4700 },
      { lat: 21.9610, lng: 92.5025 }
    ]
  },
  {
    id: 'darjeeling-para-to-keokradong',
    fromId: 'darjeeling_para',
    toId: 'keokradong',
    distanceKm: 2,
    timeLabelBangla: '৩০-৪৫ মিনিট ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.9610, lng: 92.5025 },
      { lat: 21.9500, lng: 92.5167 }
    ]
  },
  {
    id: 'keokradong-to-passing-para',
    fromId: 'keokradong',
    toId: 'passing_para',
    distanceKm: 1,
    timeLabelBangla: '২০ মিনিট ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.9500, lng: 92.5167 },
      { lat: 21.9421, lng: 92.5250 }
    ]
  },
  {
    id: 'passing-para-to-rumana-para',
    fromId: 'passing_para',
    toId: 'rumana_para',
    distanceKm: 6,
    timeLabelBangla: '২ ঘণ্টা দীর্ঘ ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.9421, lng: 92.5250 },
      { lat: 21.9100, lng: 92.5200 },
      { lat: 21.8950, lng: 92.5150 }
    ]
  },
  {
    id: 'rumana-para-to-sungsang-para',
    fromId: 'rumana_para',
    toId: 'sungsang_para',
    distanceKm: 10,
    timeLabelBangla: '৪ ঘণ্টা পার্বত্য ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.8950, lng: 92.5150 },
      { lat: 21.8750, lng: 92.5250 },
      { lat: 21.8610, lng: 92.5420 }
    ]
  },
  {
    id: 'sungsang-para-to-baklai',
    fromId: 'sungsang_para',
    toId: 'baklai',
    distanceKm: 8,
    timeLabelBangla: '৩ ঘণ্টা ট্র্যাকিং',
    costLabelBangla: 'হাঁটা পথ',
    mode: 'foot',
    path: [
      { lat: 21.8610, lng: 92.5420 },
      { lat: 21.8000, lng: 92.5350 },
      { lat: 21.7580, lng: 92.5310 }
    ]
  },
  {
    id: 'boga-lake-to-raikhiang-pukur-para',
    fromId: 'boga_lake',
    toId: 'raikhiang_pukur_para',
    distanceKm: 15,
    timeLabelBangla: '৫-৬ ঘণ্টা কঠিন এডভেঞ্চার ট্রেকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.9863, lng: 92.4356 },
      { lat: 21.9900, lng: 92.4500 },
      { lat: 22.0010, lng: 92.4630 }
    ]
  },
  {
    id: 'raikhiang-pukur-para-to-raikhiang-falls',
    fromId: 'raikhiang_pukur_para',
    toId: 'raikhiang_falls',
    distanceKm: 8,
    timeLabelBangla: '৩ ঘণ্টা ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 22.0010, lng: 92.4630 },
      { lat: 22.0080, lng: 92.4750 },
      { lat: 22.0125, lng: 92.4831 }
    ]
  },
  {
    id: 'ruma-to-boding-para',
    fromId: 'ruma',
    toId: 'boding_para',
    distanceKm: 12,
    timeLabelBangla: '৪৫ মিনিট জিপ / ৩ ঘণ্টা ট্র্যাকিং',
    costLabelBangla: 'জিপ/চাঁদের গতি',
    mode: 'chander_gari',
    path: [
      { lat: 22.0531, lng: 92.3756 },
      { lat: 22.0350, lng: 92.4000 },
      { lat: 22.0250, lng: 92.4220 }
    ]
  },
  {
    id: 'thanchi-to-tindu',
    fromId: 'thanchi',
    toId: 'tindu',
    distanceKm: 11,
    timeLabelBangla: '১ ঘণ্টা (মনোরম ইঞ্জিন নৌকা)',
    costLabelBangla: '১৫০০ টাকা নৌকা',
    mode: 'boat',
    path: [
      { lat: 21.7867, lng: 92.4289 },
      { lat: 21.7600, lng: 92.4380 },
      { lat: 21.7400, lng: 92.4500 }
    ]
  },
  {
    id: 'tindu-to-remakri',
    fromId: 'tindu',
    toId: 'remakri',
    distanceKm: 11,
    timeLabelBangla: '১ ঘণ্টা (বড়পাথর ও সাঙ্গু হয়ে)',
    costLabelBangla: '১৫০০ টাকা নৌকা',
    mode: 'boat',
    path: [
      { lat: 21.7400, lng: 92.4500 },
      { lat: 21.7000, lng: 92.4650 },
      { lat: 21.6521, lng: 92.4820 }
    ]
  },
  {
    id: 'remakri-to-sajai-para',
    fromId: 'remakri',
    toId: 'sajai_para',
    distanceKm: 14,
    timeLabelBangla: '৫ ঘণ্টা দীর্ঘ পাহাড়ি ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.6521, lng: 92.4820 },
      { lat: 21.7300, lng: 92.5100 },
      { lat: 21.8210, lng: 92.5480 }
    ]
  },
  {
    id: 'amiakhum-to-naikkhamukh',
    fromId: 'amiakhum',
    toId: 'naikkhamukh',
    distanceKm: 1,
    timeLabelBangla: '২০ মিনিট ভেলা ও ট্র্যাকিং',
    costLabelBangla: 'ভেলা ও হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.5741, lng: 92.5539 },
      { lat: 21.5641, lng: 92.5592 }
    ]
  },
  {
    id: 'thanchi-to-capital-peak',
    fromId: 'thanchi',
    toId: 'capital_peak',
    distanceKm: 25,
    timeLabelBangla: '৮ ঘণ্টা চরম ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.7867, lng: 92.4289 },
      { lat: 21.8200, lng: 92.4800 },
      { lat: 21.8475, lng: 92.5365 }
    ]
  },
  {
    id: 'thanchi-to-saka-haphong',
    fromId: 'thanchi',
    toId: 'saka_haphong',
    distanceKm: 35,
    timeLabelBangla: '১১-১২ ঘণ্টা চরম পার্বত্য ট্র্যাকিং',
    costLabelBangla: 'পায়ে হাঁটা',
    mode: 'foot',
    path: [
      { lat: 21.7867, lng: 92.4289 },
      { lat: 21.7800, lng: 92.5100 },
      { lat: 21.7871, lng: 92.6033 }
    ]
  },
  {
    id: 'sadar-to-noyacharan-para',
    fromId: 'sadar',
    toId: 'noyacharan_para',
    distanceKm: 22,
    timeLabelBangla: '১ ঘণ্টা জিপ + ২ ঘণ্টা ট্র্যাকিং',
    costLabelBangla: 'জিপ ও হাঁটা',
    mode: 'foot',
    path: [
      { lat: 22.1950, lng: 92.2183 },
      { lat: 22.1500, lng: 92.3100 },
      { lat: 22.1210, lng: 92.4350 }
    ]
  }
];

// Rich information extracted from the travel guide PDFs
export const TRANSPORT_BY_DIVISION: Record<string, { operatorBangla: string; typeBangla: string; fareBangla: string; timeBangla: string; }[]> = {
  dhaka: [
    { operatorBangla: 'এস আলম সার্ভিস (নন-এসি)', typeBangla: 'সায়দাবাদ বা কলাবাগান', fareBangla: '৬৫০ - ৭৫০ টাকা', timeBangla: '৮ - ৯ ঘণ্টা' },
    { operatorBangla: 'সুনীল সার্ভিস / শ্যামলী (নন-এসি)', typeBangla: 'কমলাপুর / সায়দাবাদ', fareBangla: '৭০০ টাকা', timeBangla: '৮ - ৯ ঘণ্টা' },
    { operatorBangla: 'সেন্ট মার্টিন পরিবহন (এসি হুন্দাই)', typeBangla: 'কলাবাগান / আরামবাগ', fareBangla: '১১০০ - ১২০০ টাকা', timeBangla: '৭ - ৮ ঘণ্টা' },
    { operatorBangla: 'হানিফ এন্টারপ্রাইজ (এসি/নন-এসি)', typeBangla: 'গাবতলী / সায়দাবাদ', fareBangla: '৬৫০ - ১১০০ টাকা', timeBangla: '৮ ঘণ্টা' },
    { operatorBangla: 'ইউনিক সার্ভিস (নন-এসি)', typeBangla: 'ফকিরাপুল', fareBangla: '৭০০ টাকা', timeBangla: '৮.৫ ঘণ্টা' },
    { operatorBangla: 'ডলফিন পরিবহন (নন-এসি)', typeBangla: 'কলাবাগান', fareBangla: '৭০০ টাকা', timeBangla: '৮.৫ ঘণ্টা' }
  ],
  chittagong: [
    { operatorBangla: 'পূর্বাণী সার্ভিস (নন-এসি)', typeBangla: 'বহদ্দারহাট বাস টার্মিনাল', fareBangla: '২২০ - ২৫০ টাকা', timeBangla: '২.৫ - ৩ ঘণ্টা' },
    { operatorBangla: 'বিআরটিসি শাটল কোচ', typeBangla: 'বহদ্দারহাট কাউন্টার', fareBangla: '২৫০ টাকা', timeBangla: '২.৫ ঘণ্টা' },
    { operatorBangla: 'পুবালী সার্ভিস (নন-এসি)', typeBangla: 'বহদ্দারহাট বাস স্ট্যান্ড', fareBangla: '২০০ টাকা', timeBangla: '৩ ঘণ্টা' },
    { operatorBangla: 'গ্রুপ চান্দের গাড়ি (চাঁদের গাড়ি)', typeBangla: 'দামপাড়া বা অলঙ্কার মোড়', fareBangla: '৪৫০০ - ৬০০০ টাকা (পুরো গাড়ি)', timeBangla: '২.৫ ঘণ্টা' }
  ],
  mymensingh: [
    { operatorBangla: 'এনা এন্টারপ্রাইজ (ঢাকা ট্রানজিট)', typeBangla: 'মাসকান্দা বাস টার্মিনাল', fareBangla: '৩৫০ + ৭৫০ টাকা', timeBangla: '২.৫ ঘণ্টা + ৮ ঘণ্টা' },
    { operatorBangla: 'শ্যামলী পরিবহন (নন-এসি কানেক্টিং)', typeBangla: 'হরিকেশর কাউন্টার', fareBangla: '১১০০ টাকা', timeBangla: '১১ ঘণ্টা' },
    { operatorBangla: 'সৌখিন পরিবহন (ঢাকা আরামবাগ ট্রানজিট)', typeBangla: 'মাসকান্দা কাউন্টার', fareBangla: '৩০০ + ১২০০ টাকা', timeBangla: '১২ ঘণ্টা' }
  ],
  sylhet: [
    { operatorBangla: 'এনা এন্টারপ্রাইজ (ঢাকা ট্রানজিট)', typeBangla: 'কদমতলী বাস টার্মিনাল', fareBangla: '৫৫০ + ৭৫০ টাকা', timeBangla: '১২ - ১৩ ঘণ্টা' },
    { operatorBangla: 'শ্যামলী সেন্টমার্টিন (এসি ট্রানজিট)', typeBangla: 'হুমায়ুন রশীদ চত্বর', fareBangla: '৭০০ + ১২০০ টাকা', timeBangla: '১১.৫ ঘণ্টা' },
    { operatorBangla: 'গ্রীন লাইন স্লিপার', typeBangla: 'কদমতলী কাউন্টার', fareBangla: '১৮০০ - ২৫০০ টাকা', timeBangla: '১০ - ১১ ঘণ্টা' }
  ],
  rajshahi: [
    { operatorBangla: 'ন্যাশনাল ট্রাভেলস (ঢাকা ট্রানজিট)', typeBangla: 'শিরোইল বাস টার্মিনাল', fareBangla: '৬৫০ + ৭৫০ টাকা', timeBangla: '১২ - ১৪ ঘণ্টা' },
    { operatorBangla: 'দেশ ট্রাভেলস এসি (ভায়া ঢাকা)', typeBangla: 'শিরোইল কাউন্টার', fareBangla: '১১০০ + ১৪০০ টাকা', timeBangla: '১১ - ১২ ঘণ্টা' },
    { operatorBangla: 'হানিফ এন্টারপ্রাইজ (নন-এসি চেইন)', typeBangla: 'ভদ্রা মোড় কাউন্টার', fareBangla: '১৩৫০ টাকা', timeBangla: '১২.৫ ঘণ্টা' }
  ],
  khulna: [
    { operatorBangla: 'টুঙ্গিপাড়া এক্সপ্রেস (পদ্মা সেতু হয়ে)', typeBangla: 'সোনাডাঙ্গা বাস টার্মিনাল', fareBangla: '৭০০ + ৮০০ টাকা', timeBangla: '১১ - ১২ ঘণ্টা' },
    { operatorBangla: 'হানিফ এন্টারপ্রাইজ (ভায়া ঢাকা)', typeBangla: 'রয়্যাল মোড় কাউন্টার', fareBangla: '১৫০০ টাকা', timeBangla: '১১ ঘণ্টা' },
    { operatorBangla: 'একে ট্রাভেলস (এসি ফ্ল্যাট স্লিপার)', typeBangla: 'সোনাডাঙ্গা কাউন্টার', fareBangla: '১৮০০ - ২২০০ টাকা', timeBangla: '৯.৫ - ১০ ঘণ্টা' }
  ],
  barisal: [
    { operatorBangla: 'এস আলম সার্ভিস (নন-এসি)', typeBangla: 'নথুল্লাবাদ টার্মিনাল (চট্ট: ট্রানজিট)', fareBangla: '৬৫০ - ৭৫০ টাকা', timeBangla: '৮ - ৯ ঘণ্টা' },
    { operatorBangla: 'সুনীল সার্ভিস / শ্যামলী (নন-এসি)', typeBangla: 'নথুল্লাবাদ কাউন্টার (ঢাকা ট্রানজিট)', fareBangla: '৭০০ টাকা', timeBangla: '৮ - ৯ ঘণ্টা' },
    { operatorBangla: 'সেন্ট মার্টিন পরিবহন (এসি হুন্দাই)', typeBangla: 'রূপাতলী স্ট্যান্ড (পদ্মা সেতু ভায়া)', fareBangla: '১১০০ - ১২০০ টাকা', timeBangla: '৭.৫ - ৮.৫ ঘণ্টা' },
    { operatorBangla: 'সাকুরা পরিবহন (পদ্মা সেতু হয়ে ঢাকা ট্রানজিট)', typeBangla: 'নথুল্লাবাদ টার্মিনাল', fareBangla: '৬০০ + ৭৫০ টাকা', timeBangla: '১১ ঘণ্টা' },
    { operatorBangla: 'লঞ্চ এডভেঞ্চার (সদরঘাট ট্রানজিট)', typeBangla: 'বরিশাল লঞ্চ ঘাট', fareBangla: '৪০০ (ডেক) + ৮০০ টাকা', timeBangla: '১২ - ১৪ ঘণ্টা' }
  ],
  rangpur: [
    { operatorBangla: 'এনা পরিবহন (ঢাকা ট্রানজিট)', typeBangla: 'কামারপাড়া বাস টার্মিনাল', fareBangla: '৭৫০ + ৭৫০ টাকা', timeBangla: '১৩ - ১৫ ঘণ্টা' },
    { operatorBangla: 'হানিফ এন্টারপ্রাইজ (কানেক্টিং)', typeBangla: 'মেডিকেল মোড় কাউন্টার', fareBangla: '১৪০০ - ১৫০০ টাকা', timeBangla: '১৩ ঘণ্টা' },
    { operatorBangla: 'এসআর ট্রাভেলস (এসি ভায়া ঢাকা)', typeBangla: 'কামারপাড়া কাউন্টার', fareBangla: '১২০০ + ১৪০০ টাকা', timeBangla: '১২ ঘণ্টা' }
  ],
  coxsbazar: [
    { operatorBangla: 'সরাসরি বাস (নন-এসি)', typeBangla: 'কক্সবাজার বাস টার্মিনাল', fareBangla: '২২০ - ৩০০ টাকা', timeBangla: '৩ ঘণ্টা' },
    { operatorBangla: 'পূরবী / ইউনিক পরিবহন', typeBangla: 'ঝাউতলা কাউন্টার', fareBangla: '২৫০ টাকা', timeBangla: '৩ - ৩.৫ ঘণ্টা' },
    { operatorBangla: 'গ্রুপ চাঁদের গাড়ি (ট্যুরিস্ট জিপ)', typeBangla: 'লাবনী পয়েন্ট / কলাতলী', fareBangla: '৫০০০ - ৭০০০ টাকা (আসা-যাওয়া)', timeBangla: '২.৫ ঘণ্টা' }
  ],
  rangamati: [
    { operatorBangla: 'পার্বত্য স্পেশাল বাস', typeBangla: 'রাঙ্গামাটি বাস কাউন্টার', fareBangla: '১৮ো - ২৫০ টাকা', timeBangla: '২ - ২.৫ ঘণ্টা' },
    { operatorBangla: 'বিআরটিসি কানেক্টিং বাস', typeBangla: 'রিজার্ভ বাজার কাউন্টার', fareBangla: '২০০ টাকা', timeBangla: '২.5 ঘণ্টা' },
    { operatorBangla: 'রিজার্ভ জিপ (চাঁদের গাড়ি)', typeBangla: 'তবলছড়ি স্ট্যান্ড', fareBangla: '৪০০০ - ৫০০০ টাকা', timeBangla: '২ ঘণ্টা' }
  ],
  khagrachhari: [
    { operatorBangla: 'সরাসরি পার্বত্য শান্তি পরিবহন', typeBangla: 'খাগড়াছড়ি বাস টার্মিনাল', fareBangla: '২৫০ - ৩৫০ টাকা', timeBangla: '৩.৫ ঘণ্টা' },
    { operatorBangla: 'চাঁদের গাড়ি (এডভেঞ্চার রুট)', typeBangla: 'শাপলা চত্বর স্ট্যান্ড', fareBangla: '৫৫০০ - ৭০০০ টাকা', timeBangla: '৩ ঘণ্টা' }
  ]
};

export const GUIDE_INFO: GuidePDFInfo = {
  transportDhaka: TRANSPORT_BY_DIVISION.dhaka,
  accommodation: [
    {
      id: 'venus',
      nameBangla: 'ভেনাস রিসোর্ট ও কটেজ',
      nameEnglish: 'Venus Resort',
      typeBangla: 'বিলাসবহুল রিসোর্ট',
      locationBangla: 'মেঘলা পর্যটন কেন্দ্র, বান্দরবান সদর',
      phone: '01552-808000',
      rentBangla: '১২০০ - ৩৫০০ টাকা',
      specialityBangla: 'প্রাকৃতিক শান্ত পরিবেশ, নিজস্ব বাংলো, হানিমুন সাপেক্ষ'
    },
    {
      id: 'hillview',
      nameBangla: 'হোটেল হিল ভিউ',
      nameEnglish: 'Hotel Hill View',
      typeBangla: 'হোটেল (মাঝারি)',
      locationBangla: 'বাস স্টেশন সংলগ্ন, বান্দরবান সদর',
      phone: '01820-125992',
      rentBangla: '৮০০ - ২৩০০ টাকা',
      specialityBangla: 'শহর কেন্দ্রিক, যাতায়াতের জন্য সুবিধাজনক স্থান'
    },
    {
      id: 'greenland',
      nameBangla: 'হোটেল গ্রিন ল্যান্ড',
      nameEnglish: 'Hotel Green Land',
      typeBangla: 'হোটেল (বাজেট)',
      locationBangla: 'থানচি বাস স্টেশন রোড, বান্দরবান',
      phone: '01819-859823',
      rentBangla: '৬০০ - ১২০০ টাকা',
      specialityBangla: 'বাজেট ফ্রেন্ডলি ট্রাভেলারদের প্রিয় কটেজ'
    },
    {
      id: 'plaza',
      nameBangla: 'হোটেল প্লাজা বান্দরবান',
      nameEnglish: 'Hotel Plaza',
      typeBangla: 'থ্রি-স্টার হোটেল',
      locationBangla: 'আর্মি পাড়া, বান্দরবান সদর',
      phone: '01678-060107',
      rentBangla: '১০০০ - ৩০০০ টাকা',
      specialityBangla: 'পরিবারের থাকার জন্য উপযুক্ত আধুনিক কামরা'
    },
    {
      id: 'sanguinn',
      nameBangla: 'সাঙ্গু ইন',
      nameEnglish: 'Sangu Inn',
      typeBangla: 'রিভারসাইড রিসোর্ট',
      locationBangla: 'সাঙ্গু নদী তীর সংলগ্ন, বান্দরবান শহর',
      phone: '01824-699134',
      rentBangla: '১২০০ - ২৫০০ টাকা',
      specialityBangla: 'নদীর শান্ত প্রবহমান দৃশ্য এবং ব্যালকনি ভিউ'
    },
    {
      id: 'nilgiri_army',
      nameBangla: 'নীলগিরি হিল কটেজ (আর্মি পরিচালিত)',
      nameEnglish: 'Nilgiri Resort',
      typeBangla: 'হাই-এন্ড রিসোর্ট',
      locationBangla: 'নীলগিরি পাহাড়চূড়া, থানচি রোড',
      phone: '01769-307525',
      rentBangla: '৩০০০ - ৮০০০ টাকা',
      specialityBangla: 'মেঘের সরাসরি ভিউ, সকালের নাস্তাসহ অত্যন্ত চমৎকার ব্যবস্থাপনা (আগে বুকিং লাগবে)'
    },
    {
      id: 'boga_bwm',
      nameBangla: 'বগালেক আদিবাসী কটেজ',
      nameEnglish: 'Boga Lake Tribal Cottages',
      typeBangla: 'মাচাং কটেজ ও হোমস্টে',
      locationBangla: 'বগালেক পাহাড়চূড়া গ্রাম',
      phone: 'স্থানীয় গাইড ভিত্তিক',
      rentBangla: '১৫০ - ৩০০ টাকা',
      specialityBangla: 'বম আদিবাসীদের আতিথেয়তা, মাচাং স্টাইল থাকার জায়গা, প্রকৃত পাহাড়ি জীবন'
    },
    {
      id: 'remakri_boarding',
      nameBangla: 'রেমাক্রি ঘরোয়া হোমস্টে',
      nameEnglish: 'Remakri Homestay',
      typeBangla: 'কাঠের কটেজ',
      locationBangla: 'রেমাক্রি বাজার, সাঙ্গু নদীর পাড়',
      phone: 'গাইডের মাধ্যমে সরাসরি',
      rentBangla: '২০০ - ৫০০ টাকা',
      specialityBangla: 'নদীর সুমধুর কুলকুল শব্দ শুনতে শুনতে রাত কাটানোর অতুলনীয় পরিবেশ'
    }
  ],
  restaurants: [
    { nameBangla: 'রূপসী বাংলা রেস্তোরাঁ (পাহাড়ী মোরগ রান্না)', locationBangla: 'বান্দরবান শহর', phone: '01816-257027' },
    { nameBangla: 'তাজমহল রেস্তোরাঁ (সাশ্রয়ী বাঙ্গালী খাবার)', locationBangla: 'বান্দরবান সদর', phone: '01550-601792' },
    { nameBangla: 'ক্যাফে হিলসাইড (ভিউ সহ নাস্তা)', locationBangla: 'চিম্বুক রোড, বান্দরবান', phone: '01716-406123' },
    { nameBangla: 'ছুঁইঝাল রেস্টুরেন্ট', locationBangla: 'রাজার মাঠের পাশ, সদর', phone: '01520-101792' },
    { nameBangla: 'নাফাখুম রেস্টুরেন্ট ও কটেজ', locationBangla: 'থানচি বাস স্টেশন', phone: '01845-995587' }
  ],
  emergencyContacts: [
    { nameBangla: 'জাতীয় জরুরি সেবা', phone: '999' },
    { nameBangla: 'বান্দরবান জেলা প্রশাসন', phone: '0361-62042' },
    { nameBangla: 'বান্দরবান পর্যটন তথ্য কেন্দ্র', phone: '0361-63040' },
    { nameBangla: 'থানচি পুলিশ ফাঁড়ি / থানা', phone: '0361-88011' },
    { nameBangla: 'রুমা পুলিশ স্টেশন', phone: '0361-79010' },
    { nameBangla: 'পর্যটন হেল্পলাইন', phone: '01847-425020' },
    { nameBangla: 'ফায়ার সার্ভিস বান্দরবান', phone: '102 / 0361-62102' }
  ],
  packingListBangla: [
    'হালকা রেইনকোট বা রেইন পনচো (বর্ষা মৌসুমে পাহাড়ে অতি প্রয়োজনীয়)',
    'পাহাড়ি ট্র্যাকিংয়ের জন্য ভালো গ্রিপ যুক্ত ট্র্যাকিং জুতো বা স্যান্ডেল',
    'সানস্ক্রিন লোশন, হ্যাট, রোদচশমা এবং মশা নিরোধক ওডোমস ক্রিম',
    'ফার্স্ট এইড কিট, খাবার স্যালাইন, প্যারাসিটামল এবং ব্যক্তিগত প্রয়োজনীয় ওষুধপত্র',
    'পর্যাপ্ত খাবার জল পুনরুজ্জীবক ট্যাবলেট (Water Purifier)',
    'চার্জার ব্যাংক (পাওয়ার ব্যাংক) ও চার্জার কেবল, টর্চ বা শক্তিশালী হেডল্যাম্প',
    'ছোট সাইজের ওয়াটারপ্রুফ ট্র্যাকিং ব্যাকপ্যাক (দীর্ঘ ট্র্যাকিংয়ের সময় অতিরিক্ত জিনিস রুমায় রেখে যাওয়ার পরামর্শ)',
    'জাতীয় পরিচয়পত্র (NID) কার্ড বা পাসপোর্টের ফটোকপি ৫-৮ কপি এবং ৪ কপি পাসপোর্ট সাইজ ছবি (সেনা পারমিট পাসের জন্য)',
    'পর্যাপ্ত ক্যাশ টাকা (পাহাড়ে এটিএম বা কার্ড পেমেন্টের মোবাইল নেটওয়ার্ক পাওয়া যায় না বললেই চলে)'
  ]
};

export const TOUR_PLANS: TourPlan[] = [
  {
    id: 'plan_3_days',
    titleBangla: '৩ দিনের সংক্ষিপ্ত ট্যুর প্ল্যান (Short Trip)',
    titleEnglish: '3 Days Short Trip Plan',
    subtitleBangla: 'বান্দরবানের আশেপাশের সবচেয়ে চমৎকার ও আকর্ষণীয় দর্শনীয় স্থানগুলো সহজেই কভার করার রুট।',
    durationDays: 3,
    days: [
      {
        dayNo: 1,
        titleBangla: 'দিন ১: আগমন ও বান্দরবান শহর ভ্রমণ',
        activitiesBangla: [
          'ঢাকা বা ময়মনসিংহ থেকে রাতের বাসে রওনা দিয়ে ভোরে বান্দরবান পৌঁছানো।',
          'শহরের হোটেল বা রিসোর্টে চেক-ইন করে একটু ফ্রেশ এবং বিশ্রাম নেওয়া।',
          'সকাল ৯টায় বালাঘাটা এলাকার ঐতিহ্যবাহী স্বর্ণমন্দির দর্শন।',
          'দুপুরে মেঘলা পর্যটন কমপ্লেক্সে ঝুলন্ত সেতু এবং বোট রাইডিং উপভোগ করা।',
          'পাহাড়ি আদিবাসী মোরগের তরকারি দিয়ে দুপুরের অসাধারণ মধ্যাহ্নভোজ।',
          'বিকেলে নীলাচল পাহাড়ে মনকাড়া সূর্যাস্ত দেখা এবং রাতে শহরে অবস্থান।'
        ],
        routeSpotIds: ['sadar', 'goldentemple', 'meghla', 'nilachal', 'sadar']
      },
      {
        dayNo: 2,
        titleBangla: 'দিন ২: শৈলপ্রপাত, চিম্বুক ও নীলগিরি রিসোর্ট',
        activitiesBangla: [
          'ভোরে চাঁদের গাড়ি (জিপ) রিসার্ভ করে অসাধারণ চিম্বুক রোডে রওনা।',
          'পথে শৈলপ্রপাত ঝরনার শীতল পানিতে স্নান ও আদিবাসী গ্রাম পরিদর্শন।',
          'মিলনছড়ি ভিউপয়েন্টে ছবি তোলা এবং প্রান্তিক লেকের নিস্তব্ধ পাহাড়ে ভ্রমণ।',
          'দুপুরে ২৫০০ ফুট উঁচুতে অবস্থিত চিম্বুক পাহাড়ে মধ্যাহ্নভোজ ও মেঘ ছোঁয়া।',
          'বিকেল নাগাদ আর্মি পরিচালিত নীলগিরি রিসোর্টে পৌঁছে অতি চমৎকার সূর্যাস্ত দেখা।',
          'রাতে নীলগিরি পাহাড়ের ঠাণ্ডা বাতাসে ক্যাম্পিং অথবা শহরের কটেজে ফিরে আসা।'
        ],
        routeSpotIds: ['sadar', 'shailopropat', 'milonchori', 'prantik_lake', 'chimbuk', 'nilgiri', 'sadar']
      },
      {
        dayNo: 3,
        titleBangla: 'দিন ৩: শহরের ঐতিহ্য এবং ঢাকা প্রত্যাবর্তন',
        activitiesBangla: [
          'ভোরে নীলগিরির অসাধারণ সূর্যোদয় ও মেঘের সমুদ্র দেখা।',
          'সকালে শহরে ফিরে এসে আদিবাসী খাঁটি হস্তশিল্প পণ্য ও শাল কেনাকাটা।',
          'সাঙ্গু নদীর শান্ত বুকে নৌকা চড়ে কিছুটা সময় অতিবাহিত করা।',
          'বিকেলে অথবা রাতে ঢাকার বাসে চড়ে তৃপ্তিময় বান্দরবান স্মৃতি নিয়ে বিদায়।'
        ],
        routeSpotIds: ['sadar', 'chittagong', 'dhaka']
      }
    ]
  },
  {
    id: 'plan_5_days',
    titleBangla: '৫ দিনের রোমাঞ্চকর বগালেক ট্যুর প্ল্যান (Mid Trip)',
    titleEnglish: '5 Days Adventure Boga Lake Plan',
    subtitleBangla: 'কেওক্রাডং শৃঙ্গ জয়ের রুট এবং রহস্যময় উঁচু জলাশয় বগালেক ট্র্যাকিংয়ের অসাধারণ রুট।',
    durationDays: 5,
    days: [
      {
        dayNo: 1,
        titleBangla: 'দিন ১: আগমন, মেঘলা ও নীলাচল সূর্যাস্ত',
        activitiesBangla: [
          'সকালে পৌঁছে হোটেলে চেক-ইন এবং সকালের জলখাবার।',
          'স্বর্ণমন্দির ও মেঘলা ঝুলন্ত সেতু ভ্রমণ।',
          'বিকেলে নীলাচল পাহাড়ের চূড়া থেকে সূর্যাস্ত দেখতে দেখতে হারিয়ে যাওয়া।'
        ],
        routeSpotIds: ['sadar', 'goldentemple', 'meghla', 'nilachal', 'sadar']
      },
      {
        dayNo: 2,
        titleBangla: 'দিন ২: আঁকাবাঁকা শৈলপ্রপাত, চিম্বুক ও নীলগিরি ভ্রমণ',
        activitiesBangla: [
          'সকালে শৈলপ্রপাত ও মিলনছড়ি ভিউপয়েন্ট সফর।',
          'চিম্বুক পাহাড়ের আদিবাসী গ্রামে আতিথেয়তা।',
          'বিকেলে নীলগিরির শান্ত পাহাড় চূড়ায় মেঘের আনাগোনা উপভোগ এবং রাতযাপন।'
        ],
        routeSpotIds: ['sadar', 'shailopropat', 'milonchori', 'chimbuk', 'nilgiri', 'sadar']
      },
      {
        dayNo: 3,
        titleBangla: 'দিন ৩: রুমা যাত্রা ও নদীপথ',
        activitiesBangla: [
          'সকালে নীলগিরি থেকে ফিরে রুমার উদ্দেশে সরাসরি চাঁদের গাড়িতে রওনা।',
          'রুমা বাজারে পৌঁছে গাইডের সাথে পরিচয় এবং সেনা ক্যাম্পের অতি গুরুত্বপূর্ণ পারমিট লিখন।',
          'রুমা খাল হয়ে বোটে ঐতিহ্যবাহী এবং চমৎকার ঋজুক ঝরনা ঘুরে আসা।',
          'রুমা বাজারে শান্ত পরিবেশে রাতে সাধারণ হোটেলে সুস্বাদু আদিবাসী খাবার ও রাত্রিযাপন।'
        ],
        routeSpotIds: ['sadar', 'ruma', 'rijhuk', 'ruma']
      },
      {
        dayNo: 4,
        titleBangla: 'দিন ৪: বগালেক ট্র্যাকিং ও বম কটেজে বসবাস',
        activitiesBangla: [
          'খুব সকালে রুমা বাজার থেকে চাঁদের গাড়িতে করে বগালেক বেজে যাত্রা।',
          'বগালেক কটেজে মালামাল রেখে চারপাশে ঘুরে বেড়ানো।',
          'উঁচু পাহাড়ের মাঝে মিষ্টি পানির হ্রদ বগালেকের অসাধারণ সূর্যাস্ত উপভোগ।',
          'রাতে বম আদিবাসীদের কাঠের তৈরি মাচাং ঘরে আদিবাসী আদা-চা পান ও পাহাড়ি আড্ডা।'
        ],
        routeSpotIds: ['ruma', 'munlai_para', 'boga_lake']
      },
      {
        dayNo: 5,
        titleBangla: 'দিন ৫: ফিরে আসা এবং ঢাকা প্রত্যাবর্তন',
        activitiesBangla: [
          'সকালে বগালেকের অসাধারণ সূর্যোদয় দেখা।',
          'বগালেক ছেড়ে জিপে করে রুমা বাজার এবং সেখান থেকে বান্দরবান সদর শহরে ফেরা।',
          'পাহাড়ি আদিবাসী হস্তশিল্পের চাদর কেনাকাটা করে রাতে ঢাকার বাসে চড়া।'
        ],
        routeSpotIds: ['boga_lake', 'ruma', 'sadar', 'dhaka']
      }
    ]
  },
  {
    id: 'plan_7_days',
    titleBangla: '৭ দিনের দুর্গম নাফাখুম ও কেওক্রাডং ট্রেইল (Full Safari)',
    titleEnglish: '7 Days Extreme Trekking Safari',
    subtitleBangla: 'যারা কঠোর পরিশ্রম করতে ভালোবাসেন এবং থানচি-রেমাক্রি-নাফাখুমের সাথে কেওক্রাডংও কভার করতে চান।',
    durationDays: 7,
    days: [
      {
        dayNo: 1,
        titleBangla: 'দিন ১: আগমন ও বান্দরবান সদর',
        activitiesBangla: [
          'সকালে সদরে পৌঁছে ফ্রেশ হওয়া এবং চমৎকার স্বর্ণমন্দির দর্শন।',
          'বিকেলে নীলাচলে সূর্যাস্ত ও মেঘ উপভোগ করা।'
        ],
        routeSpotIds: ['sadar', 'goldentemple', 'nilachal', 'sadar']
      },
      {
        dayNo: 2,
        titleBangla: 'দিন ২: চিম্বুক ও চমৎকার নীলগিরি পাহাড়',
        activitiesBangla: [
          'সকালে শৈলপ্রপাত ও মিলনছড়ি ভিউপয়েন্ট সফর।',
          'চিম্বুক পাহাড় অতিক্রম করে সরাসরি নীলগিরি চলে যাওয়া এবং সেখানে মেঘের খেলা উপভোগ করা।'
        ],
        routeSpotIds: ['sadar', 'shailopropat', 'milonchori', 'chimbuk', 'nilgiri']
      },
      {
        dayNo: 3,
        titleBangla: 'দিন ৩: থানচি যাত্রা ও সাঙ্গু নদীর শান্ত বোট রাইডিং',
        activitiesBangla: [
          'নীলগিরির চোখ ধাঁধানো সূর্যোদয় দেখে জিপে থানচি সদরের বাঁকা সড়কে রওনা।',
          'থানচিতে বিজিবি ক্যাম্প ও থানায় লিখিত পারমিট জমা দেওয়া এবং অনুমোদিত গাইড নির্বাচন।',
          'সাঙ্গু নদী দিয়ে ইঞ্জিন নৌকায় সর্পিলাকার পাহাড়ের ভাঁজে তিন্দু বড়পাথর ছুঁয়ে রেমাক্রি যাত্রা।',
          'রেমাক্রিতে মারমা সংস্কৃতির কাঠের মাচাং কটেজে শান্ত নদী গর্জনের সাথে রাতযাপন।'
        ],
        routeSpotIds: ['nilgiri', 'thanchi', 'remakri']
      },
      {
        dayNo: 4,
        titleBangla: 'দিন ৪: নাফাখুম জলপ্রপাত ট্র্যাকিং',
        activitiesBangla: [
          'ভোরে উঠে রেমাক্রি খালের বালি এবং পিচ্ছিল পিচ্ছিল পাথর ডিঙিয়ে নাফাখুম ট্র্যাকিং।',
          'পাহাড়ি জলপ্রপাত নাফাখুমের বিশাল গতি দেখে মুগ্ধ হওয়া এবং শীতল পানিতে জলকেলি।',
          'বিকেলে ফিরে রেমাক্রি গ্রামের আদিবাসীদের সাথে আড্ডা এবং ঐতিহ্যবাহী পাহাড়ি জুম ভাত খাওয়া।'
        ],
        routeSpotIds: ['remakri', 'nafakhum', 'remakri']
      },
      {
        dayNo: 5,
        titleBangla: 'দিন ৫: চরম অ্যাডভেঞ্চার - অমিয়াখুম ও ভেলাখুম দর্শন',
        activitiesBangla: [
          'খুব ভোরে উঠে দেবতা পাহাড় নামক খাড়া পর্বত চূড়া জয় করে নিচে অমিয়াখুম অবতরণ।',
          'অমিয়াখুম ও ভেলাখুমে বাঁশের কায়াকিং বা ভেলা চড়ে রহস্যময় জলের স্বাদ গ্রহণ।',
          'রাতে ফিরে রেমাক্রির মাচাং কটেজে চিরনিস্তব্ধ পাহাড়ি চাঁদের রূপ দেখে ঘুমনো।'
        ],
        routeSpotIds: ['remakri', 'nafakhum', 'vella_khum', 'amiakhum', 'remakri']
      },
      {
        dayNo: 6,
        titleBangla: 'দিন ৬: ডিম পাহাড় হয়ে আলীকদম এবং সদরে ফেরা',
        activitiesBangla: [
          'রেমাক্রি বাজার থেকে নৌকায় থানচি সদরে ফেরা।',
          'থানচি থেকে চাঁদের গাড়ি নিয়ে ডিম পাহাড় সংযোগকারী পিচঢালা সর্বোচ্চ সড়ক ধরে আলীকদমে প্রবেশ।',
          'আলীকদমের মারায়নতং পাহাড় দূর থেকে দেখে সরাসরি বান্দরবান সদর শহরে ফেরা।'
        ],
        routeSpotIds: ['remakri', 'thanchi', 'dim_hill', 'alikadam', 'sadar']
      },
      {
        dayNo: 7,
        titleBangla: 'দিন ৭: শহরের শেষ মুহূর্ত ও রওনা',
        activitiesBangla: [
          'সকালে বার্মিজ ও চাকমা বাজারে কটি-শাদ ও ঐতিহ্যবাহী চাদর ক্রয়।',
          'প্রান্তিক লেকে কিছুটা শান্ত সময় কাটিয়ে চট্টগ্রামের বহদ্দারহাট হয়ে রাতে ঢাকা-ময়মনসিংহের উদ্দেশ্যে রওনা।'
        ],
        routeSpotIds: ['sadar', 'prantik_lake', 'chittagong', 'dhaka']
      }
    ]
  }
];
