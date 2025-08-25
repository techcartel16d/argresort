import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

const services = [
  {
    id: 1,
    title: 'Painter',
    image: require('../../assets/images/serviceicons/painter.png'),
    onClick: 'PainterService',
  },
];

const numColumns = 4;

const formatData = (data, numColumns) => {
  const numberOfRows = Math.ceil(data.length / numColumns);
  const formattedData = [];
  for (let i = 0; i < numberOfRows; i++) {
    const row = [];
    for (let j = 0; j < numColumns; j++) {
      const dataIndex = i * numColumns + j;
      if (dataIndex < data.length) {
        row.push(data[dataIndex]);
      } else {
        row.push({ key: `blank-${dataIndex}`, empty: true });
      }
    }
    formattedData.push(row);
  }
  return formattedData;
};



const HomeServices = () => {
  const rows = formatData(services, numColumns);
  const navigation = useNavigation();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {rows.map((row, rowIndex) => (
        <View key={rowIndex} style={styles.row}>
          {row.map((service, index) =>
            service.empty ? (
              <View key={service.key} style={styles.cardPlaceholder} />
            ) : (
              <TouchableOpacity
                key={service.id}
                style={styles.card}
                onPress={() =>
                  service.onClick && navigation.navigate(service.onClick)
                }
              >
                <Image source={service.image} style={styles.image} />
                <Text style={styles.title}>{service.title}</Text>
              </TouchableOpacity>
            ),
          )}
        </View>
      ))}
    </ScrollView>
  );
};

export default HomeServices;

const styles = StyleSheet.create({
  container: {
    padding: 0,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 18,
    marginHorizontal: 5,
  },
  card: {
    width: '20.5%',
    alignItems: 'center',
    // borderWidth: 1,
    // borderColor: '#000',
  },
  cardPlaceholder: {
    width: '20.5%',
  },
  image: {
    width: 40,
    height: 40,
    resizeMode: 'contain',
    marginBottom: 8,
  },
  title: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'WorkSans-Medium',
  },
});
