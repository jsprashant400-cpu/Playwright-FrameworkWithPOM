//read/write CSV
//read/write JSON
//read/write excel
//randomUser
//randommNumber
export class Helper
{

 randomEmail(prefix="testdata")
{
   const email=`${prefix}_${Date.now()}@email.com`
   return email
}
}