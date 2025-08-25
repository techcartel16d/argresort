import React, { useRef, useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
  Animated,
  useWindowDimensions,
  Image,
} from 'react-native';

const originalImages = [
  { id: '1', source: require('../../assets/images/slider1.jpg') },
  { id: '2', source: require('../../assets/images/slider2.jpg') },
  { id: '3', source: require('../../assets/images/slider3.jpg') },
];



export default function BasicSlider({ sliderImg }) {
  // console.log("sliderImg", sliderImg)

  // Add first and last image for looping effect
  const images = [
    sliderImg[sliderImg.length - 1],
    ...sliderImg,
    sliderImg[0],
  ];


  const scrollX = useRef(new Animated.Value(0)).current;
  const scrollViewRef = useRef(null);
  const { width: windowWidth, height: windowHeightRaw } = useWindowDimensions();
  const windowHeight = windowHeightRaw * 0.25;
  const [index, setIndex] = useState(1);

  useEffect(() => {
    scrollToIndex(index, false); // Scroll to first real item on mount
  }, []);

  const scrollToIndex = (i, animated = true) => {
    scrollViewRef.current?.scrollTo({ x: i * windowWidth, animated });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      let nextIndex = index + 1;
      scrollToIndex(nextIndex);
      setIndex(nextIndex);
    }, 3000);

    return () => clearInterval(interval);
  }, [index, windowWidth]);

  const onMomentumScrollEnd = e => {
    let offsetX = e.nativeEvent.contentOffset.x;
    let newIndex = Math.round(offsetX / windowWidth);

    // Handle looping
    if (newIndex === images.length - 1) {
      // reached fake last slide
      setIndex(1);
      setTimeout(() => scrollToIndex(1, false), 0);
    } else if (newIndex === 0) {
      // reached fake first slide
      setIndex(images.length - 2);
      setTimeout(() => scrollToIndex(images.length - 2, false), 0);
    } else {
      setIndex(newIndex);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.scrollContainer, { height: windowHeight }]}>
        <ScrollView
          ref={scrollViewRef}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onMomentumScrollEnd}
          onScroll={Animated.event(
            [{ nativeEvent: { contentOffset: { x: scrollX } } }],
            { useNativeDriver: false },
          )}
          scrollEventThrottle={16}>
          {images.map((item, idx) => (
            <View key={idx} style={{ width: windowWidth }}>
              <Image source={{uri:item.image_url}} style={styles.card} />
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.indicatorContainer}>
        {originalImages.map((_, i) => {
          const inputRange = [
            windowWidth * i,
            windowWidth * (i + 1),
            windowWidth * (i + 2),
          ];

          const width = scrollX.interpolate({
            inputRange,
            outputRange: [8, 20, 8],
            extrapolate: 'clamp',
          });

          const dotColor = scrollX.interpolate({
            inputRange,
            outputRange: ['#999', '#007AFF', '#999'],
            extrapolate: 'clamp',
          });

          return (
            <Animated.View
              key={i}
              style={[styles.normalDots, { width, backgroundColor: dotColor }]}
            />
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scrollContainer: {
    // shadowColor: '#6A6C6E',
    // shadowOffset: { width: 10, height: -10 },
    // shadowOpacity: 1,
  },
  card: {
    flex: 1,
    marginBottom: 0,
    width: '95%',
    borderRadius: 10,
    overflow: 'hidden',
    resizeMode: 'cover',
    alignSelf: 'center',
  },
  indicatorContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    top: 5,
  },
  normalDots: {
    height: 8,
    borderRadius: 4,
    marginHorizontal: 4,
  },
});

// import React, {useRef, useEffect, useState} from 'react';
// import {
//   SafeAreaView,
//   ScrollView,
//   StyleSheet,
//   View,
//   Animated,
//   useWindowDimensions,
//   Image,
// } from 'react-native';

// // Local image array
// const images = [
//   {id: '1', source: require('../../assets/images/slider1.jpg')},
//   {id: '2', source: require('../../assets/images/slider2.jpg')},
//   {id: '3', source: require('../../assets/images/slider3.jpg')},
// ];

// export default BasicSlider = () => {
//   const scrollX = useRef(new Animated.Value(0)).current;
//   const scrollViewRef = useRef(null);
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const {width: windowWidth, height: windowHeightRaw} = useWindowDimensions();
//   const windowHeight = windowHeightRaw * 0.25;

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (scrollViewRef.current) {
//         const nextIndex = (currentIndex + 1) % images.length;
//         const targetX = nextIndex * windowWidth;
//         scrollViewRef.current.scrollTo({x: targetX, animated: true});
//         setCurrentIndex(nextIndex);
//       }
//     }, 3000);

//     return () => clearInterval(interval);
//   }, [currentIndex, windowWidth]);

//   return (
//     <SafeAreaView style={styles.container}>
//       <View style={[styles.scrollContainer, {height: windowHeight}]}>
//         <ScrollView
//           ref={scrollViewRef}
//           horizontal
//           style={styles.scrollViewStyle}
//           pagingEnabled
//           showsHorizontalScrollIndicator={false}
//           onScroll={Animated.event(
//             [{nativeEvent: {contentOffset: {x: scrollX}}}],
//             {useNativeDriver: false},
//           )}
//           scrollEventThrottle={16}>
//           {images.map((item, index) => (
//             <View key={item.id} style={{width: windowWidth}}>
//               <Image source={item.source} style={styles.card} />
//             </View>
//           ))}
//         </ScrollView>
//       </View>

//       <View style={styles.indicatorContainer}>
//         {images.map((_, index) => {
//           const width = scrollX.interpolate({
//             inputRange: [
//               windowWidth * (index - 1),
//               windowWidth * index,
//               windowWidth * (index + 1),
//             ],
//             outputRange: [8, 20, 8],
//             extrapolate: 'clamp',
//           });

//           const dotColor = scrollX.interpolate({
//             inputRange: [
//               windowWidth * (index - 1),
//               windowWidth * index,
//               windowWidth * (index + 1),
//             ],
//             outputRange: ['black', 'blue', 'black'],
//             extrapolate: 'clamp',
//           });

//           return (
//             <Animated.View
//               key={index}
//               style={[styles.normalDots, {width}, {backgroundColor: dotColor}]}
//             />
//           );
//         })}
//       </View>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   scrollViewStyle: {
//     borderRadius: 10,
//   },
//   scrollContainer: {
//     shadowColor: '#6A6C6E',
//     shadowOffset: {
//       width: 10,
//       height: -10,
//     },
//     shadowOpacity: 1,
//   },
//   card: {
//     flex: 1,
//     marginBottom: 0,
//     width: '95%',
//     borderRadius: 10,
//     overflow: 'hidden',
//     resizeMode: 'cover',
//     alignSelf: 'center',
//   },
//   indicatorContainer: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     alignItems: 'center',
//     top: 5,
//   },
//   normalDots: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     marginHorizontal: 4,
//   },
// });
