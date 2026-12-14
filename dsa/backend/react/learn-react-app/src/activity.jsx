
// export default function Activity({userName, textColor}) {
//   let styles = {color: textColor};
//   return(
//     <h1 style={styles}> Hello,{userName}</h1>
//   );
// }

//or

export default function Activity({userName, textColor}) {
  return(
    <h1 style={{color: textColor}}> Hello,{userName}</h1>
  );
}
