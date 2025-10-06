import React from "react";
import CreateAccountContent from "../organisms/CreateAccountContent";

export function CreateAccountTemplate() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 -mt-[10rem] md:-mt-[4rem]">
      <CreateAccountContent />
    </div>
  );
}

export default CreateAccountTemplate;
