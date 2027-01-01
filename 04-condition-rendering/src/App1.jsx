function App1() {

  const isLogin = true;
  const name = "Yan Phayu";
  const isLoading = false;

  if (isLoading) {
    return <div className="loading"></div>
  }
  else {
    // if(isLogin){
    //   return <h1>Welcome to dashboard {name}</h1>
    // }
    // else{
    //   return <h1>Welcome</h1>
    // }
    return <h1>{isLogin ? `Welcome to dashboard ${name}` : `Welcome`}</h1>
  }
}

export default App1