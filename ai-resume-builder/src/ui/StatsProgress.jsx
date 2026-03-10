import React from "react";
import ProgressBar from "@ramonak/react-progress-bar";

const StatsProgress = ({score}) => {
//   const score = 1003;
  let color;
  let status;
  if (score < 40) {
    ((color = "grey"), (status = "Bad"));
  } else if (score >= 40 && score < 60) {
    ((color = "pink"), (status = "good"));
  } else if (score >= 60 && score < 80) {
    ((color = "yellow"), (status = "perfect"));
  } else {
    ((color = "blue"), (status = "excellent"));
  }

  return (
    <>
      <h3>{status}</h3>
      <ProgressBar
        completed={score}
        maxCompleted={100}
        customLabel=""
        bgColor={color}
        width="650px"
      />
    </>
  );
};

export default StatsProgress;
