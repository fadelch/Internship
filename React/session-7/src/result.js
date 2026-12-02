import React, { useCallback, useState } from "react";
import Title from "./title";
import Count from "./count";
import Button from "./Buttton";

function Results() {
  const [sub1, setSub1] = useState(50);
  const [sub2, setSub2] = useState(0);
  //   const Add = () => {
  //     setSub1(sub1 + 1);
  //   };
  //   const add2 = () => {
  //     setSub2(sub2 + 1);
  //   };
  const Add = useCallback(() => {
    setSub1(sub1 + 1);
  }, [sub1]);
  const add2 = useCallback(() => {
    setSub2(sub2 + 1);
  }, [sub2]);
  return (
    <>
      <Title name="Sub 1 :" />
      <Count subject="arrabic" count={sub1} />
      <Button action={Add}>Add children for Arrabic</Button>
      <Title name="Sub 2: " />

      <Title name="Sub 2 :" />
      <Count subject="english" count={sub2} />
      <Button action={add2}>Add children for English</Button>
    </>
  );
}
export default Results;
