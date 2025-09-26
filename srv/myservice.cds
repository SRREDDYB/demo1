using myCompany.hr.lms from '../db/Students';

service MyService {
       
    @readonly
    entity Students as projection on lms.Students;  
    
    function myfootbar(msg : String) returns String;
}
