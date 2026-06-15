import React from "react";
import { useParams } from "react-router-dom";

function ExperienceDetails() {
  const { id } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center text-3xl font-bold">
      Experience Details Page: {id}
    </div>
  );
}

export default ExperienceDetails;