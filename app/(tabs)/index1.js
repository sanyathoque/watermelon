import { useEffect, useState } from 'react';
import { FlatList, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { database } from '@/db/database';

export default function HomeScreen() {
  const [showCard, setShowCard] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [notes, setNotes] = useState([]);
  const [type, setType] = useState('new'); // 'new' | 'edit'
  const [selectedId, setSelectedId] = useState('');

  useEffect(() => {
    getNotes();
    console.log('rendered');
  }, []);

  const getNotes = () => {
    const notesData = database.collections.get('notes'); // watermelon job: get collection
    notesData.query().observe().forEach((items) => {
      items.forEach((model) => {
        console.log('Note:', model._raw.note, 'Desc:', model._raw.desc);
      });

      const temp = items.map((data) => data._raw);
      setNotes(temp);
    });
  };

  const addNote = async () => {
    await database.write(async () => { // watermelon job: write transaction
      await database.get('notes').create((note) => { // watermelon job: create a note
        note.note = title;
        note.desc = desc;
      });
      setTitle('');
      setDesc('');
      setShowCard(false);
      // getNotes();
    });
  };

  const updateNote = async () => {
    if (!selectedId) return;

    await database.write(async () => { // watermelon job: write transaction
      const note = await database.get('notes').find(selectedId); // watermelon job: find record
      await note.update((item) => { // watermelon job: update record
        item.note = title;
        item.desc = desc;
      });

      setType('new');
      setTitle('');
      setDesc('');
      setShowCard(false);
      getNotes();
    });
  };

  const deleteNote = async (id) => {
    await database.write(async () => { // watermelon job: write transaction
      const note = await database.get('notes').find(id); // watermelon job: find record
      await note.destroyPermanently(); // watermelon job: delete record
      getNotes();
    });
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      {showCard && (
        <View style={{ width: '90%', paddingBottom: 20, backgroundColor: 'white', shadowColor: 'rgba(0,0,0,.5)', shadowOpacity: 0.5, alignSelf: 'center', padding: 10, marginTop: 20, borderRadius: 8 }}>
          <Text style={{ alignSelf: 'center', marginTop: 10, fontSize: 18 }}>
            {type === 'new' ? ' Add Note' : ' Update Note'}
          </Text>

          <TextInput
            placeholder="Enter Note Title"
            style={{ width: '90%', height: 50, borderWidth: 0.5, alignSelf: 'center', marginTop: 20, paddingLeft: 20 }}
            value={title}
            onChangeText={(txt) => setTitle(txt)}
          />

          <TextInput
            placeholder="Enter Note Desc"
            style={{ width: '90%', height: 50, borderWidth: 0.5, alignSelf: 'center', marginTop: 20, paddingLeft: 20 }}
            value={desc}
            onChangeText={(txt) => setDesc(txt)}
          />

          <TouchableOpacity
            style={{ width: '90%', marginTop: 20, height: 50, borderRadius: 8, backgroundColor: 'purple', alignSelf: 'center', justifyContent: 'center', alignItems: 'center' }}
            onPress={() => {
              if (type === 'new') {
                addNote();
              } else {
                updateNote();
              }
            }}>
            <Text style={{ color: 'white', fontSize: 18 }}>
              {type === 'edit' ? 'Save Note' : 'Add New Note'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={{ width: '90%', marginTop: 20, height: 50, borderRadius: 8, borderWidth: 1, borderColor: 'purple', alignSelf: 'center', justifyContent: 'center', alignItems: 'center' }}
            onPress={() => {
              setShowCard(false);
            }}>
            <Text style={{ color: 'purple', fontSize: 18 }}>Cancel</Text>
          </TouchableOpacity>
        </View>
      )}

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={{ width: '90%', height: 80, alignSelf: 'center', borderWidth: 0.5, paddingLeft: 20, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingRight: 10 }}>
            <View>
              <Text style={{ fontSize: 18 }}>{item.note}</Text>
              <Text>{item.desc}</Text>
            </View>

            <View>
              <Text
                style={{ color: 'red' }}
                onPress={() => {
                  deleteNote(item.id);
                }}>
                DELETE
              </Text>
              <Text
                style={{ color: 'blue', marginTop: 10 }}
                onPress={() => {
                  setType('edit');
                  setTitle(item.note);
                  setDesc(item.desc || '');
                  setSelectedId(item.id);
                  setShowCard(true);
                }}>
                EDIT
              </Text>
            </View>
          </View>
        )}
      />

      <TouchableOpacity
        style={{ width: '100%', bottom: 30, height: 60, backgroundColor: 'purple', position: 'absolute', alignSelf: 'center', justifyContent: 'center', alignItems: 'center' }}
        onPress={() => {
          setShowCard(true);
        }}>
        <Text style={{ color: 'white', fontSize: 18 }}>Add New Note</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
