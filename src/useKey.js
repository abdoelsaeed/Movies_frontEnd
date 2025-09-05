import { useState, useEffect } from "react";

export function useKey(key,action) {
  useEffect(
    function () {
      function callback(e) {
        if (e.code.toLowerCase() === key.toLowerCase()) {
          action();
        }
      }
      document.addEventListener("keydown", callback);

      return function () {
        //لي حطيت كول باك هنا عشان في الريموف لازم تحط نفس الداله اللي انت كنت مستخدمها
        document.removeEventListener("keydown", callback);
      };
    },
    [action,key]
  );
}
