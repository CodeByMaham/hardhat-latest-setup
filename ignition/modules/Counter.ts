const { buildModule } = require("@nomicfoundation/hardhat-ignition/modules");

export default buildModule("CounterModule", (m: any) => {
  const counter = m.contract("Counter");
  m.call(counter, "incBy", [5n]);

  return { counter };
});
