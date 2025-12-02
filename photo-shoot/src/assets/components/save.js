export const saveValue = (value) => {
  let curr = 1;
  if (localStorage.getItem("saveValue") != undefined) {
    curr = parseInt(localStorage.getItem("saveValue"));
  }
  localStorage.setItem("saveValue", value);
};

export const getValue = () => {
  if (localStorage.getItem("saveValue") == undefined) {
    return 1;
  } else {
    return localStorage.getItem("saveValue");
  }
};
