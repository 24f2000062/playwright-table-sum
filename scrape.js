const { chromium } = require("playwright");

(async () => {

    const browser = await chromium.launch({
        headless: true
    });

    const page = await browser.newPage();

    let total = 0;

    for(let seed=79;seed<=88;seed++){

        const url=`https://sanand0.github.io/tdsdata/js_table/?seed=${seed}`;

        console.log("Opening",url);

        await page.goto(url);

        await page.waitForSelector("table");

        const nums=await page.$$eval("table td",tds=>
            tds.map(td=>Number(td.textContent.trim()))
        );

        const sum=nums.reduce((a,b)=>a+b,0);

        console.log(`Seed ${seed} = ${sum}`);

        total+=sum;
    }

    console.log("====================");
    console.log("TOTAL =",total);
    console.log("====================");

    await browser.close();

})();