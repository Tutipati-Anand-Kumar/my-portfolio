export interface CountryPhoneCode {
  iso: string;
  name: string;
  dial: string;
  minDigits: number;
  maxDigits: number;
}

// Complete official ITU-T E.164 country & territory calling codes (245 regions)
export const COUNTRY_PHONE_CODES: CountryPhoneCode[] = [
  {
    "iso": "IN",
    "name": "India",
    "dial": "91",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "AF",
    "name": "Afghanistan",
    "dial": "93",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "AX",
    "name": "Åland Islands",
    "dial": "358",
    "minDigits": 6,
    "maxDigits": 10
  },
  {
    "iso": "AL",
    "name": "Albania",
    "dial": "355",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "DZ",
    "name": "Algeria",
    "dial": "213",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "AS",
    "name": "American Samoa",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "AD",
    "name": "Andorra",
    "dial": "376",
    "minDigits": 6,
    "maxDigits": 9
  },
  {
    "iso": "AO",
    "name": "Angola",
    "dial": "244",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "AI",
    "name": "Anguilla",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "AG",
    "name": "Antigua & Barbuda",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "AR",
    "name": "Argentina",
    "dial": "54",
    "minDigits": 10,
    "maxDigits": 11
  },
  {
    "iso": "AM",
    "name": "Armenia",
    "dial": "374",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "AW",
    "name": "Aruba",
    "dial": "297",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "AC",
    "name": "Ascension Island",
    "dial": "247",
    "minDigits": 5,
    "maxDigits": 5
  },
  {
    "iso": "AU",
    "name": "Australia",
    "dial": "61",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "AT",
    "name": "Austria",
    "dial": "43",
    "minDigits": 7,
    "maxDigits": 13
  },
  {
    "iso": "AZ",
    "name": "Azerbaijan",
    "dial": "994",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "BS",
    "name": "Bahamas",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BH",
    "name": "Bahrain",
    "dial": "973",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "BD",
    "name": "Bangladesh",
    "dial": "880",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BB",
    "name": "Barbados",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BY",
    "name": "Belarus",
    "dial": "375",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "BE",
    "name": "Belgium",
    "dial": "32",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "BZ",
    "name": "Belize",
    "dial": "501",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "BJ",
    "name": "Benin",
    "dial": "229",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BM",
    "name": "Bermuda",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BT",
    "name": "Bhutan",
    "dial": "975",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "BO",
    "name": "Bolivia",
    "dial": "591",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "BA",
    "name": "Bosnia & Herzegovina",
    "dial": "387",
    "minDigits": 8,
    "maxDigits": 9
  },
  {
    "iso": "BW",
    "name": "Botswana",
    "dial": "267",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "BR",
    "name": "Brazil",
    "dial": "55",
    "minDigits": 10,
    "maxDigits": 11
  },
  {
    "iso": "IO",
    "name": "British Indian Ocean Territory",
    "dial": "246",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "VG",
    "name": "British Virgin Islands",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "BN",
    "name": "Brunei",
    "dial": "673",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "BG",
    "name": "Bulgaria",
    "dial": "359",
    "minDigits": 8,
    "maxDigits": 9
  },
  {
    "iso": "BF",
    "name": "Burkina Faso",
    "dial": "226",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "BI",
    "name": "Burundi",
    "dial": "257",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "KH",
    "name": "Cambodia",
    "dial": "855",
    "minDigits": 8,
    "maxDigits": 9
  },
  {
    "iso": "CM",
    "name": "Cameroon",
    "dial": "237",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CA",
    "name": "Canada",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "CV",
    "name": "Cape Verde",
    "dial": "238",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "BQ",
    "name": "Caribbean Netherlands",
    "dial": "599",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "KY",
    "name": "Cayman Islands",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "CF",
    "name": "Central African Republic",
    "dial": "236",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "TD",
    "name": "Chad",
    "dial": "235",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "CL",
    "name": "Chile",
    "dial": "56",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CN",
    "name": "China",
    "dial": "86",
    "minDigits": 11,
    "maxDigits": 11
  },
  {
    "iso": "CX",
    "name": "Christmas Island",
    "dial": "61",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CC",
    "name": "Cocos (Keeling) Islands",
    "dial": "61",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CO",
    "name": "Colombia",
    "dial": "57",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "KM",
    "name": "Comoros",
    "dial": "269",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "CG",
    "name": "Congo - Brazzaville",
    "dial": "242",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CD",
    "name": "Congo - Kinshasa",
    "dial": "243",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "CK",
    "name": "Cook Islands",
    "dial": "682",
    "minDigits": 5,
    "maxDigits": 5
  },
  {
    "iso": "CR",
    "name": "Costa Rica",
    "dial": "506",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "CI",
    "name": "Côte d’Ivoire",
    "dial": "225",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "HR",
    "name": "Croatia",
    "dial": "385",
    "minDigits": 8,
    "maxDigits": 9
  },
  {
    "iso": "CU",
    "name": "Cuba",
    "dial": "53",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "CW",
    "name": "Curaçao",
    "dial": "599",
    "minDigits": 7,
    "maxDigits": 8
  },
  {
    "iso": "CY",
    "name": "Cyprus",
    "dial": "357",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "CZ",
    "name": "Czechia",
    "dial": "420",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "DK",
    "name": "Denmark",
    "dial": "45",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "DJ",
    "name": "Djibouti",
    "dial": "253",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "DM",
    "name": "Dominica",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "DO",
    "name": "Dominican Republic",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "EC",
    "name": "Ecuador",
    "dial": "593",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "EG",
    "name": "Egypt",
    "dial": "20",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "SV",
    "name": "El Salvador",
    "dial": "503",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "GQ",
    "name": "Equatorial Guinea",
    "dial": "240",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "ER",
    "name": "Eritrea",
    "dial": "291",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "EE",
    "name": "Estonia",
    "dial": "372",
    "minDigits": 7,
    "maxDigits": 8
  },
  {
    "iso": "SZ",
    "name": "Eswatini",
    "dial": "268",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "ET",
    "name": "Ethiopia",
    "dial": "251",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "FK",
    "name": "Falkland Islands",
    "dial": "500",
    "minDigits": 5,
    "maxDigits": 5
  },
  {
    "iso": "FO",
    "name": "Faroe Islands",
    "dial": "298",
    "minDigits": 6,
    "maxDigits": 6
  },
  {
    "iso": "FJ",
    "name": "Fiji",
    "dial": "679",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "FI",
    "name": "Finland",
    "dial": "358",
    "minDigits": 6,
    "maxDigits": 10
  },
  {
    "iso": "FR",
    "name": "France",
    "dial": "33",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GF",
    "name": "French Guiana",
    "dial": "594",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PF",
    "name": "French Polynesia",
    "dial": "689",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "GA",
    "name": "Gabon",
    "dial": "241",
    "minDigits": 7,
    "maxDigits": 8
  },
  {
    "iso": "GM",
    "name": "Gambia",
    "dial": "220",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "GE",
    "name": "Georgia",
    "dial": "995",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "DE",
    "name": "Germany",
    "dial": "49",
    "minDigits": 10,
    "maxDigits": 11
  },
  {
    "iso": "GH",
    "name": "Ghana",
    "dial": "233",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GI",
    "name": "Gibraltar",
    "dial": "350",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "GR",
    "name": "Greece",
    "dial": "30",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "GL",
    "name": "Greenland",
    "dial": "299",
    "minDigits": 6,
    "maxDigits": 6
  },
  {
    "iso": "GD",
    "name": "Grenada",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "GP",
    "name": "Guadeloupe",
    "dial": "590",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GU",
    "name": "Guam",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "GT",
    "name": "Guatemala",
    "dial": "502",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "GG",
    "name": "Guernsey",
    "dial": "44",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "GN",
    "name": "Guinea",
    "dial": "224",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GW",
    "name": "Guinea-Bissau",
    "dial": "245",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GY",
    "name": "Guyana",
    "dial": "592",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "HT",
    "name": "Haiti",
    "dial": "509",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "HN",
    "name": "Honduras",
    "dial": "504",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "HK",
    "name": "Hong Kong SAR China",
    "dial": "852",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "HU",
    "name": "Hungary",
    "dial": "36",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "IS",
    "name": "Iceland",
    "dial": "354",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "ID",
    "name": "Indonesia",
    "dial": "62",
    "minDigits": 9,
    "maxDigits": 12
  },
  {
    "iso": "IR",
    "name": "Iran",
    "dial": "98",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "IQ",
    "name": "Iraq",
    "dial": "964",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "IE",
    "name": "Ireland",
    "dial": "353",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "IM",
    "name": "Isle of Man",
    "dial": "44",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "IL",
    "name": "Israel",
    "dial": "972",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "IT",
    "name": "Italy",
    "dial": "39",
    "minDigits": 9,
    "maxDigits": 10
  },
  {
    "iso": "JM",
    "name": "Jamaica",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "JP",
    "name": "Japan",
    "dial": "81",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "JE",
    "name": "Jersey",
    "dial": "44",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "JO",
    "name": "Jordan",
    "dial": "962",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "KZ",
    "name": "Kazakhstan",
    "dial": "7",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "KE",
    "name": "Kenya",
    "dial": "254",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "KI",
    "name": "Kiribati",
    "dial": "686",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "XK",
    "name": "Kosovo",
    "dial": "383",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "KW",
    "name": "Kuwait",
    "dial": "965",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "KG",
    "name": "Kyrgyzstan",
    "dial": "996",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "LA",
    "name": "Laos",
    "dial": "856",
    "minDigits": 9,
    "maxDigits": 10
  },
  {
    "iso": "LV",
    "name": "Latvia",
    "dial": "371",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "LB",
    "name": "Lebanon",
    "dial": "961",
    "minDigits": 7,
    "maxDigits": 8
  },
  {
    "iso": "LS",
    "name": "Lesotho",
    "dial": "266",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "LR",
    "name": "Liberia",
    "dial": "231",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "LY",
    "name": "Libya",
    "dial": "218",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "LI",
    "name": "Liechtenstein",
    "dial": "423",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "LT",
    "name": "Lithuania",
    "dial": "370",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "LU",
    "name": "Luxembourg",
    "dial": "352",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MO",
    "name": "Macao SAR China",
    "dial": "853",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MG",
    "name": "Madagascar",
    "dial": "261",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MW",
    "name": "Malawi",
    "dial": "265",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MY",
    "name": "Malaysia",
    "dial": "60",
    "minDigits": 9,
    "maxDigits": 10
  },
  {
    "iso": "MV",
    "name": "Maldives",
    "dial": "960",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "ML",
    "name": "Mali",
    "dial": "223",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MT",
    "name": "Malta",
    "dial": "356",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MH",
    "name": "Marshall Islands",
    "dial": "692",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "MQ",
    "name": "Martinique",
    "dial": "596",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MR",
    "name": "Mauritania",
    "dial": "222",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MU",
    "name": "Mauritius",
    "dial": "230",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "YT",
    "name": "Mayotte",
    "dial": "262",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MX",
    "name": "Mexico",
    "dial": "52",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "FM",
    "name": "Micronesia",
    "dial": "691",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "MD",
    "name": "Moldova",
    "dial": "373",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MC",
    "name": "Monaco",
    "dial": "377",
    "minDigits": 8,
    "maxDigits": 9
  },
  {
    "iso": "MN",
    "name": "Mongolia",
    "dial": "976",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "ME",
    "name": "Montenegro",
    "dial": "382",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MS",
    "name": "Montserrat",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "MA",
    "name": "Morocco",
    "dial": "212",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MZ",
    "name": "Mozambique",
    "dial": "258",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "MM",
    "name": "Myanmar (Burma)",
    "dial": "95",
    "minDigits": 7,
    "maxDigits": 10
  },
  {
    "iso": "NA",
    "name": "Namibia",
    "dial": "264",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "NR",
    "name": "Nauru",
    "dial": "674",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "NP",
    "name": "Nepal",
    "dial": "977",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "NL",
    "name": "Netherlands",
    "dial": "31",
    "minDigits": 9,
    "maxDigits": 11
  },
  {
    "iso": "NC",
    "name": "New Caledonia",
    "dial": "687",
    "minDigits": 6,
    "maxDigits": 6
  },
  {
    "iso": "NZ",
    "name": "New Zealand",
    "dial": "64",
    "minDigits": 8,
    "maxDigits": 10
  },
  {
    "iso": "NI",
    "name": "Nicaragua",
    "dial": "505",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "NE",
    "name": "Niger",
    "dial": "227",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "NG",
    "name": "Nigeria",
    "dial": "234",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "NU",
    "name": "Niue",
    "dial": "683",
    "minDigits": 4,
    "maxDigits": 7
  },
  {
    "iso": "NF",
    "name": "Norfolk Island",
    "dial": "672",
    "minDigits": 6,
    "maxDigits": 6
  },
  {
    "iso": "KP",
    "name": "North Korea",
    "dial": "850",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "MK",
    "name": "North Macedonia",
    "dial": "389",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "MP",
    "name": "Northern Mariana Islands",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "NO",
    "name": "Norway",
    "dial": "47",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "OM",
    "name": "Oman",
    "dial": "968",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "PK",
    "name": "Pakistan",
    "dial": "92",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "PW",
    "name": "Palau",
    "dial": "680",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "PS",
    "name": "Palestinian Territories",
    "dial": "970",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PA",
    "name": "Panama",
    "dial": "507",
    "minDigits": 7,
    "maxDigits": 8
  },
  {
    "iso": "PG",
    "name": "Papua New Guinea",
    "dial": "675",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "PY",
    "name": "Paraguay",
    "dial": "595",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PE",
    "name": "Peru",
    "dial": "51",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PH",
    "name": "Philippines",
    "dial": "63",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "PL",
    "name": "Poland",
    "dial": "48",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PT",
    "name": "Portugal",
    "dial": "351",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PR",
    "name": "Puerto Rico",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "QA",
    "name": "Qatar",
    "dial": "974",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "RE",
    "name": "Réunion",
    "dial": "262",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "RO",
    "name": "Romania",
    "dial": "40",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "RU",
    "name": "Russia",
    "dial": "7",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "RW",
    "name": "Rwanda",
    "dial": "250",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "WS",
    "name": "Samoa",
    "dial": "685",
    "minDigits": 7,
    "maxDigits": 10
  },
  {
    "iso": "SM",
    "name": "San Marino",
    "dial": "378",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "ST",
    "name": "São Tomé & Príncipe",
    "dial": "239",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "SA",
    "name": "Saudi Arabia",
    "dial": "966",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "SN",
    "name": "Senegal",
    "dial": "221",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "RS",
    "name": "Serbia",
    "dial": "381",
    "minDigits": 8,
    "maxDigits": 10
  },
  {
    "iso": "SC",
    "name": "Seychelles",
    "dial": "248",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "SL",
    "name": "Sierra Leone",
    "dial": "232",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "SG",
    "name": "Singapore",
    "dial": "65",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "SX",
    "name": "Sint Maarten",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "SK",
    "name": "Slovakia",
    "dial": "421",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "SI",
    "name": "Slovenia",
    "dial": "386",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "SB",
    "name": "Solomon Islands",
    "dial": "677",
    "minDigits": 5,
    "maxDigits": 7
  },
  {
    "iso": "SO",
    "name": "Somalia",
    "dial": "252",
    "minDigits": 7,
    "maxDigits": 9
  },
  {
    "iso": "ZA",
    "name": "South Africa",
    "dial": "27",
    "minDigits": 5,
    "maxDigits": 9
  },
  {
    "iso": "KR",
    "name": "South Korea",
    "dial": "82",
    "minDigits": 9,
    "maxDigits": 10
  },
  {
    "iso": "SS",
    "name": "South Sudan",
    "dial": "211",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "ES",
    "name": "Spain",
    "dial": "34",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "LK",
    "name": "Sri Lanka",
    "dial": "94",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "BL",
    "name": "St. Barthélemy",
    "dial": "590",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "SH",
    "name": "St. Helena",
    "dial": "290",
    "minDigits": 5,
    "maxDigits": 5
  },
  {
    "iso": "KN",
    "name": "St. Kitts & Nevis",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "LC",
    "name": "St. Lucia",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "MF",
    "name": "St. Martin",
    "dial": "590",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "PM",
    "name": "St. Pierre & Miquelon",
    "dial": "508",
    "minDigits": 6,
    "maxDigits": 9
  },
  {
    "iso": "VC",
    "name": "St. Vincent & Grenadines",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "SD",
    "name": "Sudan",
    "dial": "249",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "SR",
    "name": "Suriname",
    "dial": "597",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "SJ",
    "name": "Svalbard & Jan Mayen",
    "dial": "47",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "SE",
    "name": "Sweden",
    "dial": "46",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "CH",
    "name": "Switzerland",
    "dial": "41",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "SY",
    "name": "Syria",
    "dial": "963",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "TW",
    "name": "Taiwan",
    "dial": "886",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "TJ",
    "name": "Tajikistan",
    "dial": "992",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "TZ",
    "name": "Tanzania",
    "dial": "255",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "TH",
    "name": "Thailand",
    "dial": "66",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "TL",
    "name": "Timor-Leste",
    "dial": "670",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "TG",
    "name": "Togo",
    "dial": "228",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "TK",
    "name": "Tokelau",
    "dial": "690",
    "minDigits": 4,
    "maxDigits": 7
  },
  {
    "iso": "TO",
    "name": "Tonga",
    "dial": "676",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "TT",
    "name": "Trinidad & Tobago",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "TA",
    "name": "Tristan da Cunha",
    "dial": "290",
    "minDigits": 4,
    "maxDigits": 4
  },
  {
    "iso": "TN",
    "name": "Tunisia",
    "dial": "216",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "TR",
    "name": "Türkiye",
    "dial": "90",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "TM",
    "name": "Turkmenistan",
    "dial": "993",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "TC",
    "name": "Turks & Caicos Islands",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "TV",
    "name": "Tuvalu",
    "dial": "688",
    "minDigits": 6,
    "maxDigits": 7
  },
  {
    "iso": "VI",
    "name": "U.S. Virgin Islands",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "UG",
    "name": "Uganda",
    "dial": "256",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "UA",
    "name": "Ukraine",
    "dial": "380",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "AE",
    "name": "United Arab Emirates",
    "dial": "971",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "GB",
    "name": "United Kingdom",
    "dial": "44",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "US",
    "name": "United States",
    "dial": "1",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "UY",
    "name": "Uruguay",
    "dial": "598",
    "minDigits": 8,
    "maxDigits": 8
  },
  {
    "iso": "UZ",
    "name": "Uzbekistan",
    "dial": "998",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "VU",
    "name": "Vanuatu",
    "dial": "678",
    "minDigits": 7,
    "maxDigits": 7
  },
  {
    "iso": "VA",
    "name": "Vatican City",
    "dial": "39",
    "minDigits": 9,
    "maxDigits": 10
  },
  {
    "iso": "VE",
    "name": "Venezuela",
    "dial": "58",
    "minDigits": 10,
    "maxDigits": 10
  },
  {
    "iso": "VN",
    "name": "Vietnam",
    "dial": "84",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "WF",
    "name": "Wallis & Futuna",
    "dial": "681",
    "minDigits": 6,
    "maxDigits": 6
  },
  {
    "iso": "EH",
    "name": "Western Sahara",
    "dial": "212",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "YE",
    "name": "Yemen",
    "dial": "967",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "ZM",
    "name": "Zambia",
    "dial": "260",
    "minDigits": 9,
    "maxDigits": 9
  },
  {
    "iso": "ZW",
    "name": "Zimbabwe",
    "dial": "263",
    "minDigits": 9,
    "maxDigits": 9
  }
];
