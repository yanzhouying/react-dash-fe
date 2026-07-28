import {
    getGroups,
    getCodes
}
from "../storage/commonCodeStorage";



export async function fetchCodeGroups(){

    return getGroups();

}



export async function fetchCodes(
    groupCode:string
){

    return getCodes(groupCode);

}


// export async function fetchCodeGroups(){

//  return axios.get(
//    "/api/common-code/groups"
//  );

// }


// export async function fetchCodes(
//  groupCode:string
// ){

//  return axios.get(
//  `/api/common-code/groups/${groupCode}/codes`
//  );

// }