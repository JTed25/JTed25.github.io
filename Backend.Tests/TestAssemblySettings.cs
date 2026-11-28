//Voorkomt dat meerdere testhosts tegelijk rollen proberen aan te maken in dezelfde database.
using Xunit;

[assembly: CollectionBehavior(DisableTestParallelization = true)]
