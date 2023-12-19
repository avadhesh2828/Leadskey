import React from "react";
import { Dimensions, Text, View } from "react-native";
import { LineChart } from "react-native-chart-kit";

export default function LineChartDraw (){
  const screenWidth = Dimensions.get("window").width;
  const chartConfig = {
    backgroundGradientFrom: "#1E2923",
    backgroundGradientFromOpacity: 0,
    backgroundGradientTo: "#f7faf9",
    backgroundGradientToOpacity: 0.4,
    color: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
    strokeWidth: 2, // optional, default 3
    barPercentage: 0.5,
    useShadowColorFromDataset: false // optional
  };
  
  const data = {
    labels: ["January", "February", "March", "April", "May", "June"],
    datasets: [
      {
        data: [20, 45, 28, 80, 99, 43],
        color: (opacity = 1) => `rgba(243, 149, 13, ${opacity})`, // optional
        strokeWidth: 2 // optional
      }
    ],
    legend: ["invested (in Lac.)"] // optional
  };
return(
<View style={{marginVertical:10,margin:20,justifyContent:"center"}}>
  
  <LineChart
  data={data}
  width={screenWidth-40}
  height={220}
  chartConfig={chartConfig}
  withShadow={false}
  // yAxisLabel="$"
  //   yAxisSuffix="k"
/>
</View>
);
}