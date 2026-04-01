import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const Graph = ({ data }) => {
  return (
    <LineChart width={400} height={300} data={data}>
      <XAxis dataKey="year" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="temp" />
    </LineChart>
  );
};

export default Graph;