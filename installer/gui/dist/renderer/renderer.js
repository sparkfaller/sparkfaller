"use strict";
const btn = document.getElementById("btnHello");
const log = document.getElementById("log");
btn.addEventListener("click", async () => {
    log.textContent = "실행 중...";
    // window.sfller.runScript 는 preload에서 노출됨
    // @ts-ignore
    const res = await window.sfller.runScript("hello");
    if (res.ok) {
        log.textContent = res.out;
    }
    else {
        log.textContent = `ERROR: ${res.out}`;
    }
});
