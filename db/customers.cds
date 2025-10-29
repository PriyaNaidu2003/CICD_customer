namespace cus;

using { cuid } from '@sap/cds/common';

entity customer : cuid {
    name:String(100);
    city:String(100);
    ctry:String(100)
      
}


