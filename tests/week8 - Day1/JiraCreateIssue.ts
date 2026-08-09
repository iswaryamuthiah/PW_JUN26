import axios from "axios";

async function createJiraIssue() {

const response =await axios.post("https://ishwaryamg.atlassian.net/rest/api/2/issue", 


    {
            /* ***Request Body* */
            "fields": {
                "project": {
                    "key": "PI"
                },
                "issuetype": {
                    "name": "Bug"
                },
                "summary": "Login Page Bug created using Playwright with API",
                "description": "The login functionationality is a blocker"
            }
        },

            /**HEADERS** */
        {
            headers: {
                "Content-Type": "application/json"
            },

            /* *Authorization **/

            auth: {
                "username": "ishwarya.mg@gmail.com",
                "password": "ATATT3xFfGF0KZdHmLjXYVLuMJqa870ZwfoPARLi4xUxKgm83o2zKQJGWsSv7ruS7kYtf1jt3GTCEVZ22wY-XFbNrW0BQnvFTThUh5Oj7uuMWu-OuUdfx6wD93rkGCowkC_P3oXIKEcoJZ3dP7HfczDXqFrBLbcGxETejmRS82OxftNpKCN_QUY=0ADBC725"
            }
            
        }
    

    )

    console.log("Jira Issue Created: ", response.data);
    
}

createJiraIssue();


