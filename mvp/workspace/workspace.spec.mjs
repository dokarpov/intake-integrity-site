import {test,expect} from "@playwright/test";
async function role(page,name){
 await page.getByLabel("Change demo role").click();
 await page.getByRole("button",{name,exact:true}).click();
}
test("connected intake, review, audit and delivery boundary",async({page})=>{
 const errors=[];page.on("pageerror",error=>errors.push(String(error)));
 await page.goto("/mvp/");await expect(page.getByRole("heading",{name:"Review queue"})).toBeVisible();
 await role(page,"Sales");
 await page.getByLabel("Name",{exact:true}).fill("Sam Lee");
 await page.getByLabel("Email",{exact:true}).fill("sam@example.com");
 await page.getByLabel("Enquiry",{exact:true}).fill("Synthetic workflow test");
 await page.getByRole("button",{name:"Continue",exact:false}).click();
 await page.getByLabel("Privacy consent recorded").check();
 await page.getByLabel("Data processing consent recorded").check();
 await page.getByRole("button",{name:"Submit enquiry"}).click();
 await expect(page.getByText("ENQ-300 sent to the example review queue.")).toBeVisible();
 await page.getByRole("button",{name:"Return to workspace"}).click();await role(page,"Reviewer");
 await page.getByRole("button",{name:"Open ENQ-300"}).click();
 await page.getByRole("button",{name:"Continue",exact:false}).click();
 await page.getByRole("radio",{name:/Link to Studio North/}).check();
 await page.getByLabel("Independent evidence and decision reason").fill("Confirmed through independent synthetic callback");
 await page.getByLabel("I independently verified the identity.").check();
 await page.getByRole("button",{name:"Review decision"}).click();
 await page.getByRole("button",{name:"Confirm link"}).click();
 await page.getByRole("button",{name:"Inspect system route"}).click();
 await expect(page.getByRole("heading",{name:"System architecture"})).toBeVisible();
 await expect(page.getByLabel("Enquiry",{exact:true})).toHaveValue("ENQ-300");
 await page.locator('[data-node="decision"]').click();
 await expect(page.locator('[data-node="decision"]')).toContainText("Linked");
 await page.locator('[data-node="audit"]').click();
 await expect(page.locator('[data-node="audit"]')).not.toContainText("No local events");
 await page.locator('[data-node="delivery"]').click();
 await expect(page.locator('[data-node="delivery"]')).toContainText("Not queued");
 await page.getByRole("button",{name:"Open Integration admin"}).click();
 await expect(page.getByLabel("Intake reference")).toHaveValue("ENQ-300");
 await page.getByRole("button",{name:"Find delivery"}).click();
 await expect(page.getByText("No outbox entry or receiver acknowledgement exists.",{exact:false})).toBeVisible();
 await expect(page.getByRole("button",{name:/retry/i})).toHaveCount(0);
 expect(errors).toEqual([]);
});
test("architecture reflows with connected nodes and no horizontal overflow",async({page})=>{
 await page.goto("/mvp/?view=architecture");
 await expect(page.locator('[data-node="decision"]')).toBeVisible();
 await expect(page.locator(".archWires > g")).toHaveCount(9);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
 await page.locator('[data-node="safety"]').click();
 await expect(page.getByRole("button",{name:"Open Reviewer"})).toBeVisible();
});
test("role boundaries and integrity example",async({page})=>{
 await page.goto("/mvp/");await expect(page.getByRole("button",{name:"Select cases"})).toHaveCount(0);
 await role(page,"Review manager");await expect(page.getByRole("button",{name:"Select cases"})).toBeVisible();
 await role(page,"Security admin");
 await page.getByRole("button",{name:"Review verification"}).click();
 await page.getByLabel("Example fixture").selectOption("tampered");
 await page.getByRole("button",{name:"Verify example"}).click();
 await expect(page.getByText("Hash mismatch detected")).toBeVisible();
});

test("resolver scenarios preserve explicit failure and manual review paths",async({page})=>{
 await page.goto("/mvp/?view=architecture");
 await page.getByLabel("Architecture layer").selectOption("routing");
 await page.getByLabel("Reference example").selectOption("conflict");
 await expect(page.locator('[data-layer="route"]')).toContainText("Review");
 await page.getByLabel("Resolver",{exact:true}).selectOption("external");
 await expect(page.locator('[data-layer="route"]')).toContainText("Error");
 await expect(page.locator('[data-layer="next"]')).toContainText("Block delivery");
});
test("organization setup validates field mapping before export",async({page})=>{
 await page.goto("/mvp/?demoRole=integration_admin&task=setup");
 await page.getByLabel("Organization name").fill("Synthetic organization");
 await page.getByRole("button",{name:"Continue",exact:true}).click();
 await page.getByRole("button",{name:"Continue",exact:true}).click();
 await page.getByLabel("Record ID").fill("phone");
 await page.getByRole("button",{name:"Validate mapping"}).click();
 await expect(page.getByRole("alert")).toContainText("Map four different fields");
 await page.getByLabel("Record ID").fill("id");
 await page.getByRole("button",{name:"Validate mapping"}).click();
 await expect(page.getByText("2 synthetic records mapped.",{exact:false})).toBeVisible();
});
