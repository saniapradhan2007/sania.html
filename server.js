const API_BASE_URL="htt:// localhost :3000";

const getApi = async () => {
    try {
        const response=await fetch(API_BASE_URL,{
            method:"GET",
        });
        if (!response.ok){
             throw new Error(`HTTP error! Status :${response.status}`);
    }
    const data =await response .text (); 
    console.log (data);
    return data ;
    } catch (error){ 
        if (error){
            console.log(error);
        }
    }
    finally {
        console.log("code comlete");
    }
    
}
getApi();