// ---------------- //
// HELPER FUNCTIONS //
// ---------------- //

//description: this file holds miscellaneous helper functions

//helper function to check password strength
export const helperPassword = (password) => {
    if (password.length < 8) {  //must be at least 8 characters
        return false;
    }
    if (!password.match(/[A-Z]/)) { //must have an upper case
        return false;
    }
    if (!password.match(/[a-z]/)) { //must have a lower case
        return false;
    }
    if (!password.match(/[0-9]/)) { //must have a number
        return false;
    }
    if (password.match(/[\s]/)) {   //no spaces allowed
        return false;
    }
    return true;
}

//helper function to check email validity
export const helperEmail = (email) => {
    if (!email.match(/^[a-zA-Z0-9]+@[a-zA-Z0-9]+\.[A-Za-z]+$/)) {
        return false;
    }
    return true;
}

//check if date is in format DD/MM/YYYY
export const helperDate = (date) => {
    //check if date is in format DD/MM/YYYY and after 01/12/2023
    if (!date.match(/^(0[1-9]|[12][0-9]|3[01])\/(0[1-9]|1[012])\/202[3-9]$/)) {
        return false;
    }
    return true;
}

//check rating is between 1 and 10
export const helperRating = (rating) => {
    if (rating < 1 || rating > 10) {
        return false;
    }
    return true;
}

//check if filter is a number or string
export const isFilterNumber = (attribute) => {
    //if attribute is one of the following, then filter is a number: years_of_experience, age, doctor_id, patient_id, staff_id, hospital_rating, staff_rating
    if (attribute === "years of experience" || attribute === "age" || attribute === "doctor id" || attribute==="id" || attribute === "patient id" || attribute === "staff id" || attribute === "hospital rating" || attribute === "staff rating") {
        return true;
    }
    else{
        return false;
    }
}