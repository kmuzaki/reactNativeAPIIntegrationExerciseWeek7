import RefreshButton from '@/components/buttons/RefreshButton';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native';

// Employee data shape
type Employee = {
  id: number;
  employee_name: string;
  employee_age: number;
  employee_salary: number;
};

type ApiResponse = {
  status: string;
  data: Employee[];
  message: string;
};

const index = () => {
  // Storing states
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  // Function to filter employees by salary
  function RichEmployees(employee: Employee) {
    return employee.employee_salary > 500000;
  }

  // Function to give card color based on age
  function AgeColor(item: Employee) {
    if (item.employee_age >= 50) {
      return 'rgb(127, 253, 127)';
    } else if (item.employee_age >= 40) {
      return 'rgb(255, 241, 111)';
    } else if (item.employee_age >= 30) {
      return 'rgb(110, 125, 255)';
    } else if (item.employee_age >= 20) {
      return 'rgb(241, 133, 113)';
    }
  }

  // Fetching data from API
  const fetchEmployees = async () => {
    try {
      const response = await fetch(
        'https://dummy.restapiexample.com/api/v1/employees'
      );
      const json: ApiResponse = await response.json();
      setEmployees(json.data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  // Run function when screen loads
  useEffect(() => {
    fetchEmployees();
  }, []);

  // Conditional rendering (4 states)
  // Loading
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading employees...</Text>
      </View>
    );
  }

  // Error
  if (error) {
    // return (
    //     <View style={styles.center}>
    //     <Text>Failed to load data</Text>
    //     <RefreshButton title="Refresh data" onPress={() => {
    //         setError(false);
    //         setLoading(true);
    //         fetchEmployees();
    //       }} />

    //     </View>
    // );
    setError(false);
    setLoading(true);
    fetchEmployees();
  }

  // No data
  if (employees.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No employees found</Text>
      </View>
    );
  }

  // rendering data
  return (
  <View style={styles.container}>
    <View style={{height: '5%', backgroundColor: 'rgb(0, 59, 252)'}}>
      <Text style={{color: 'white', fontSize: 20, fontWeight: 'bold', textAlign: 'center', paddingVertical: 10}}>Employee List</Text>
    </View>
    {/* <TouchableOpacity onPress={() => {
        setError(false);
        setLoading(true);
        fetchEmployees();
      }}>
      <Text>Refresh data</Text>
    </TouchableOpacity> */}

    <RefreshButton title="Refresh data" onPress={() => {
        setError(false);
        setLoading(true);
        fetchEmployees();
      }} />

    <FlatList<Employee>
        // data={employees}
        data={employees.filter(RichEmployees)}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
        <View style={[styles.card, {backgroundColor: AgeColor(item)}]}>
          <Text>
            Name: <Text>{item.employee_name}</Text>
          </Text>
          <Text>
            Salary: <Text>{item.employee_salary}</Text>
          </Text>
          <Text>
            Age: <Text>{item.employee_age}</Text>
          </Text>
        </View>
        )}
    />
  </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1
    },

    center: {
        justifyContent: 'center',
        alignItems: 'center'
    },

    card: {
        backgroundColor: "lightgray",
        padding: 15,
        marginVertical: 5,
        marginHorizontal: 10,
        borderRadius: 7
    }
})

export default index