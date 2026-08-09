import {expect, test} from "@playwright/test"

let accessToken: any;
let leadId: any;

test.describe.serial("API Validataion",async()=>{

   test("Get Access Token", async({request}) =>
    {
        const responseVal=await request.post("https://orgfarm-b4812d1dba-dev-ed.develop.my.salesforce.com/services/oauth2/token", 
            {
                headers:{
                    "Content-Type": "application/x-www-form-urlencoded"
                },
                data:{
                    "grant_type": "client_credentials",
                    "client_id": "3MVG9HtWXcDGV.nFeH0etT9Lkq5rSa9a.dGdcKEQ9evlRExCc_DsV74MNDNOfczaJIA2OPPhgmTLHjlBVqsc1",
                    "client_secret": "2614D9F1C23E99A04400C965BD4832C5CD6D78B4DCDFE80BB6BAD3B2253BF186"
                }
            })
            
        const responseBody=await responseVal.json();
        accessToken=responseBody.access_token;
        console.log("Access Token: ", responseBody.access_token);

    })

    test("Create Lead",async({request})=>{

        const response=await request.post("https://orgfarm-b4812d1dba-dev-ed.develop.my.salesforce.com/services/data/v58.0/sobjects/Lead", {
            headers:{
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            data:{
                "FirstName": "John",
                "LastName": "Doe",
                "Email": "john.doe@example.com"
            }
        })
        const responseBody=await response.json();
        leadId=responseBody.id;
        console.log("Lead Created with ID: ", responseBody.id);
        expect(response.status()).toBe(201);
        })
    

    test("Update Lead",async({request})=>{

        const response = await request.patch(`https://orgfarm-b4812d1dba-dev-ed.develop.my.salesforce.com/services/data/v58.0/sobjects/Lead/${leadId}`, {

            headers:{
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            },
            data:{
                "LastName": "Smith"
            }
        })
        const responseBody=await response.json();
        console.log("Lead Updated: ", responseBody);
        expect(response.status()).toBe(204);
    })



    test("Delete Lead",async({request})=>{
        const response = await request.delete(`https://orgfarm-b4812d1dba-dev-ed.develop.my.salesforce.com/services/data/v58.0/sobjects/Lead/${leadId}`, {
            headers:{
                "Authorization": `Bearer ${accessToken}`,
                "Content-Type": "application/json"
            }
        })
        const responseBody=await response.json();
        console.log("Lead Deleted: ", responseBody);
        expect(response.status()).toBe(204);
    })

})
