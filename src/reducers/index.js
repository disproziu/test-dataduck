import updateEmailList from "./email-list";

const reducer = (state = {}, action) => ({
  emailList: updateEmailList(state.emailList, action),
});

export default reducer;
