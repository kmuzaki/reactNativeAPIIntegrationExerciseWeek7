import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View, StyleSheet } from 'react-native';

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
    return (
        <View style={styles.center}>
        <Text>Failed to load data</Text>
        </View>
    );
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
  <FlatList<Employee>
      data={employees}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
      <View style={styles.card}>
        <Text>
          Name: <Text>{item.employee_name}</Text>
        </Text>
      </View>
      )}
  />
}

const styles = StyleSheet.create({

})

export default index