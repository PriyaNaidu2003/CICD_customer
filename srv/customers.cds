using { cus } from '../db/customers';

service Cust_srv @(requires: 'authenticated-user') {

    entity customer
    @(restrict: [
    { grant: '*', to: 'RiskManager' }
  ])
    
     as projection on cus.customer;
     annotate customer with @odata.draft.enabled;

}