import React from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  StyleSheet,
} from 'react-native';

const wishlist = [
  {
    id:'1',
    name:'MacBook Air M2',
    price:'Rp14.500.000',
    image:'https://picsum.photos/200?2'
  },
  {
    id:'2',
    name:'iPad Air',
    price:'Rp9.500.000',
    image:'https://picsum.photos/200?2'
  },
  {
    id:'3',
    name:'Logitech Mouse',
    price:'Rp350.000',
    image:'https://picsum.photos/200?2'
  }
];

export default function WishlistScreen(){

  return(
    <View style={styles.container}>

      <Text style={styles.title}>❤️ Wishlist Saya</Text>

      <FlatList
        data={wishlist}
        keyExtractor={(item)=>item.id}
        renderItem={({item})=>(
          <View style={styles.card}>
            <Image
              source={{uri:item.image}}
              style={styles.image}
            />

            <View>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.price}>{item.price}</Text>
            </View>
          </View>
        )}
      />

    </View>
  )

}

const styles=StyleSheet.create({

container:{
flex:1,
backgroundColor:'#009da2',
padding:15,
},

title:{
fontSize:28,
fontWeight:'bold',
color:'white',
marginBottom:20,
},

card:{
backgroundColor:'#ffffff',
padding:15,
borderRadius:15,
marginBottom:15,
flexDirection:'row',
alignItems:'center',
},

image:{
width:70,
height:70,
borderRadius:10,
marginRight:15,
},

name:{
fontSize:18,
fontWeight:'bold',
},

price:{
color:'green',
marginTop:5,
fontWeight:'bold',
}

});