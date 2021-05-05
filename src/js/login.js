
/**
 * Salve l'user name nel local storage
 * @param {*} userName 
 */
export function saveUserToLocal(userName) {
  window.localStorage.setItem('user', userName);
}

/**
 * 
 */
export function removeUserFromLocal() {
  localStorage.removeItem("user");
}

/**
 * Restituisce l'user name attualmente salvato nel localstorage
 */
export function getUserName() {
  let user = window.localStorage.getItem('user');
  if (user) {
    return (user);
  }
}

/*
 * allow the click on the gauth login & logout buttons. No more in use
*/
export function modifyUiLogin(userObj) {
  const el = document.getElementById("user-content");
  const signOutUser = "Log out " + userObj.ofa;
  $('#user-content').attr("hidden", false);
  $('#google-signout').attr("hidden", false);
  $('#google-signout-text').text(signOutUser);
  //el.classList.remove("hidden");
}

/**
 * Reindirizza all'editor 
 */
export function loadEditor() {
  onclick = "location.href='editor.html';"
}

/**
 * Abilita o no i tasti login e logout a seconda se user sia loggato. Attualmente non usato  
 * @returns 
 */
export function checkLogin() {
  let user = getUserName();
  if (user) {
    //document.getElementById("clickable-login").removeAttribute("disabled"); 
    //document.getElementById("clickable-logout").removeAttribute("disabled");
    return user;
  }
  else {
    //document.getElementById("clickable-login").setAttribute("disabled", "");
    //document.getElementById("clickable-logout").setAttribute("disabled", "");
  }
}


/** 
 * Login usando gauth API. Non più usato 
 */
export async function login() {
  gapi.auth2.getAuthInstance().signIn().then(
    function (success) {
      let profile = success.getBasicProfile();
      let id = profile.getId(); // Do not send to your backend! Use an ID token instead.
      let name = profile.getName();
      let img = profile.getImageUrl();
      let email = profile.getEmail(); // This is null if the 'email' scope is not present.
      console.log("User signed in.");
      let accessToken = success.Ca;
      let user = {
        mail: email,
        name: name
      }
      saveUserToLocal(user.mail);
      checkLogin();
    },
    function (error) {
      // Error occurred
      console.log(error);
    }
  );
}


/**
 * Logout per gauth API. Non più usato
 */
export function logout() {
  var auth2 = gapi.auth2.getAuthInstance();
  auth2.signOut().then(function () {
    //console.log('User signed out.');
    removeUserFromLocal();
    checkLogin();
  });
  auth2.disconnect();
}