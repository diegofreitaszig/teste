var showSidebar = false;
var showHeaderbar = false;
var pathname = window.location.pathname;
function verifyPath(){
  pathname = window.location.pathname; 
  if(pathname != '/'){
    showSidebar = true;
    showHeaderbar = true;
  }
  
}