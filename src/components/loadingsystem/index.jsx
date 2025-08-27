import React, { useEffect } from 'react';

export default function LoadingSystem(props){
  useEffect(()=>{
    let wrappers = document.getElementsByClassName('wrapper');
    if(props.ativa){
      wrappers[0].classList.add('blursystem');
    }else{
      wrappers[0].classList.remove('blursystem');
    }
  },[props.ativa])
  return <div style={{height:'100%', width:'100%', zIndex:99999, position:'absolute',
                      color:'red', textAlign:'center', display: `${props.ativa ? 'block' : 'none'}`
                    }}>TESTE</div>
}